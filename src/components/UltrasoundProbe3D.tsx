import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function detectTouch(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

interface ProbeMeshProps {
  accentHex: string;
  reducedMotion: boolean;
  touchYawRef: React.MutableRefObject<{ deltaYaw: number; velYaw: number; active: boolean }>;
}

const ProbeMeshStage: React.FC<ProbeMeshProps> = ({ accentHex, reducedMotion, touchYawRef }) => {
  const gltf = useGLTF('/models/ultrasound-probe.glb');
  const groupRef = useRef<THREE.Group>(null);
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const targetColor = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  const mats = useMemo(() => {
    const lens = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.18,
    });
    const wave1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const wave2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    return { lens, wave1, wave2 };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      mats.lens.dispose();
      mats.wave1.dispose();
      mats.wave2.dispose();
    };
  }, [mats]);

  const sceneClone = useMemo(() => {
    const c = gltf.scene.clone(true);
    c.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh && obj.name.includes('Acoustic_Lens')) {
        (obj as THREE.Mesh).material = mats.lens;
      }
    });
    return c;
  }, [gltf.scene, mats.lens]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    mats.lens.color.lerp(targetColor, dt * 5);
    mats.lens.emissive.lerp(targetColor, dt * 5);
    mats.wave1.color.lerp(targetColor, dt * 5);
    mats.wave2.color.lerp(targetColor, dt * 5);
    if (rimLightRef.current) rimLightRef.current.color.lerp(targetColor, dt * 5);

    if (!groupRef.current) return;
    if (touchYawRef.current.deltaYaw !== 0) {
      groupRef.current.rotation.y += touchYawRef.current.deltaYaw;
      touchYawRef.current.deltaYaw = 0;
    } else if (!touchYawRef.current.active && Math.abs(touchYawRef.current.velYaw) > 0.01) {
      groupRef.current.rotation.y += touchYawRef.current.velYaw * dt;
      touchYawRef.current.velYaw *= Math.exp(-3.4 * dt);
    } else if (!reducedMotion) {
      groupRef.current.rotation.y += dt * 0.48;
    }

    const t = state.clock.elapsedTime;
    if (!reducedMotion) {
      groupRef.current.position.y = 0.08 + Math.sin(t * 1.6) * 0.04;
      if (wave1Ref.current) {
        const p1 = (t * 0.55) % 1;
        const s1 = 0.65 + p1 * 0.85;
        wave1Ref.current.scale.set(s1, s1, 1);
        mats.wave1.opacity = (1 - p1) * 0.45;
      }
      if (wave2Ref.current) {
        const p2 = ((t * 0.55) + 0.5) % 1;
        const s2 = 0.65 + p2 * 0.85;
        wave2Ref.current.scale.set(s2, s2, 1);
        mats.wave2.opacity = (1 - p2) * 0.36;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.68} color="#f7f4ee" />
      <directionalLight position={[4, 5, 4]} intensity={1.9} color="#fffaf0" />
      <directionalLight ref={rimLightRef} position={[-4, 2, -3]} intensity={2.1} color={accentHex} />

      <Environment resolution={32} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[3, 4, 2]} scale={[5, 2, 1]} />
          <Lightformer form="rect" intensity={1.8} color="#38a9ec" position={[-3, 2, -3]} scale={[4, 3, 1]} />
        </group>
      </Environment>

      <group ref={groupRef} rotation={[0.14, -0.35, -0.14]} scale={1.12}>
        <primitive object={sceneClone} />
      </group>

      {/* Diagnostic Acoustic Wave Rings beneath the probe lens */}
      <group position={[0, -1.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={wave1Ref} material={mats.wave1}>
          <ringGeometry args={[0.42, 0.47, 48]} />
        </mesh>
        <mesh ref={wave2Ref} material={mats.wave2}>
          <ringGeometry args={[0.42, 0.46, 48]} />
        </mesh>
      </group>
    </>
  );
};

interface UltrasoundProbe3DProps {
  accentHex: string;
  examName: string;
  reducedMotion: boolean;
}

export const UltrasoundProbe3D: React.FC<UltrasoundProbe3DProps> = ({
  accentHex,
  examName,
  reducedMotion,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [isTouch] = useState<boolean>(detectTouch);
  const touchYawRef = useRef({ deltaYaw: 0, velYaw: 0, active: false });
  const gestureRef = useRef<{
    sx: number;
    sy: number;
    lx: number;
    lt: number;
    axis: 'pending' | 'h' | 'v';
  } | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    gestureRef.current = { sx: t.clientX, sy: t.clientY, lx: t.clientX, lt: performance.now(), axis: 'pending' };
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const g = gestureRef.current;
    if (!g || e.touches.length !== 1) return;
    const t = e.touches[0];
    if (g.axis === 'pending') {
      const dx = t.clientX - g.sx;
      const dy = t.clientY - g.sy;
      if (Math.hypot(dx, dy) < 7) return;
      g.axis = Math.abs(dx) > Math.abs(dy) * 1.1 ? 'h' : 'v';
      if (g.axis === 'h') touchYawRef.current.active = true;
    }
    if (g.axis !== 'h') return;
    const now = performance.now();
    const dt = Math.max(0.008, (now - g.lt) / 1000);
    const step = (t.clientX - g.lx) * 0.012;
    touchYawRef.current.deltaYaw += step;
    touchYawRef.current.velYaw = THREE.MathUtils.clamp(step / dt, -8, 8);
    g.lx = t.clientX;
    g.lt = now;
  };

  const onTouchEnd = () => {
    gestureRef.current = null;
    touchYawRef.current.active = false;
  };

  return (
    <div
      ref={wrapRef}
      className="mm-probe-stage"
      role="img"
      aria-label={`Transdutor ecográfico 3D calibrado para ${examName} na Unidade Ex-Combatentes`}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        dpr={[1, 1.25]}
        style={{ touchAction: 'pan-y' }}
        camera={{ position: [0, 0.25, 4.2], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ProbeMeshStage
            accentHex={accentHex}
            reducedMotion={reducedMotion}
            touchYawRef={touchYawRef}
          />
          {!isTouch && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              minPolarAngle={Math.PI / 3.4}
              maxPolarAngle={Math.PI / 1.8}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};

useGLTF.preload('/models/ultrasound-probe.glb');
