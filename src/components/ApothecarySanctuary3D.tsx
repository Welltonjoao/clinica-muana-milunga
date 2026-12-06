import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { SpecialtySpec } from '../data/clinicalCatalog';

function detectTouch(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

function drawApothecaryLabel(
  canvas: HTMLCanvasElement,
  spec: SpecialtySpec
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#F7F3EA';
  ctx.fillRect(0, 0, w, h);

  // Subtle botanical double border
  ctx.strokeStyle = '#143A2F';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = spec.elixirHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  // Stylized 5-leaf crown crest at top center
  ctx.fillStyle = '#0B8AD9';
  const cx = w / 2;
  const leaves = [-0.65, -0.32, 0, 0.32, 0.65];
  leaves.forEach((ang) => {
    ctx.save();
    ctx.translate(cx, 78);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.ellipse(0, -18, 7, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
  ctx.fillStyle = '#EE9E23';
  ctx.beginPath();
  ctx.arc(cx, 84, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0969A8';
  ctx.font = '700 20px sans-serif';
  ctx.fillText('MUANA MILUNGA', cx, 122);

  ctx.fillStyle = '#44534D';
  ctx.font = '600 13px monospace';
  ctx.fillText('MEDICINA NATURAL · LUANDA', cx, 144);

  ctx.fillStyle = '#143A2F';
  ctx.font = '700 25px Georgia, serif';
  ctx.fillText(spec.labelTitle, cx, 192);

  ctx.fillStyle = '#A9431E';
  ctx.font = '600 15px sans-serif';
  ctx.fillText(spec.labelSub, cx, 220);
}

interface SanctuaryStageProps {
  specialty: SpecialtySpec;
  reducedMotion: boolean;
  touchYawRef: React.MutableRefObject<{ deltaYaw: number; velYaw: number; active: boolean }>;
}

const SanctuaryStage: React.FC<SanctuaryStageProps> = ({
  specialty,
  reducedMotion,
  touchYawRef,
}) => {
  const dropperGltf = useGLTF('/models/apothecary-dropper.glb');
  const mortarGltf = useGLTF('/models/stone-mortar.glb');
  const leafGltf = useGLTF('/models/botanical-leaf.glb');

  const rootRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const rimRef = useRef<THREE.DirectionalLight>(null);

  const targetElixir = useMemo(() => new THREE.Color(specialty.elixirHex), [specialty.elixirHex]);
  const targetRim = useMemo(() => new THREE.Color(specialty.rimHex), [specialty.rimHex]);

  const { labelCanvas, labelTex, elixirMat, labelMat } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    drawApothecaryLabel(c, specialty);
    const tex = new THREE.CanvasTexture(c);
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const eMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(specialty.elixirHex),
      emissive: new THREE.Color(specialty.elixirHex),
      emissiveIntensity: 0.28,
      roughness: 0.16,
      metalness: 0.04,
    });
    const lMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.45,
      metalness: 0.02,
    });
    return { labelCanvas: c, labelTex: tex, elixirMat: eMat, labelMat: lMat };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    drawApothecaryLabel(labelCanvas, specialty);
    labelTex.needsUpdate = true;
  }, [labelCanvas, labelTex, specialty]);

  useEffect(() => {
    return () => {
      labelTex.dispose();
      elixirMat.dispose();
      labelMat.dispose();
    };
  }, [labelTex, elixirMat, labelMat]);

  const dropperScene = useMemo(() => {
    const clone = dropperGltf.scene.clone(true);
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        if (obj.name.includes('Elixir_Core')) (obj as THREE.Mesh).material = elixirMat;
        if (obj.name.includes('Label_Front')) (obj as THREE.Mesh).material = labelMat;
      }
    });
    return clone;
  }, [dropperGltf.scene, elixirMat, labelMat]);

  const mortarScene = useMemo(() => mortarGltf.scene.clone(true), [mortarGltf.scene]);

  const orbitLeaves = useMemo(
    () =>
      [0, 1, 2, 3].map((i) => ({
        scene: leafGltf.scene.clone(true),
        angle: (i * Math.PI) / 2 + 0.4,
        y: -0.35 + (i % 2) * 0.78,
        r: 1.55 + (i % 2) * 0.18,
      })),
    [leafGltf.scene]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    elixirMat.color.lerp(targetElixir, dt * 4.5);
    elixirMat.emissive.lerp(targetElixir, dt * 4.5);
    if (rimRef.current) rimRef.current.color.lerp(targetRim, dt * 4.5);

    if (rootRef.current) {
      if (touchYawRef.current.deltaYaw !== 0) {
        rootRef.current.rotation.y += touchYawRef.current.deltaYaw;
        touchYawRef.current.deltaYaw = 0;
      } else if (!touchYawRef.current.active && Math.abs(touchYawRef.current.velYaw) > 0.01) {
        rootRef.current.rotation.y += touchYawRef.current.velYaw * dt;
        touchYawRef.current.velYaw *= Math.exp(-3.4 * dt);
      } else if (!reducedMotion) {
        rootRef.current.rotation.y += dt * 0.28;
      }
      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.25) * 0.035;
      }
    }

    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.y -= dt * 0.22;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#f7f4ee" />
      <directionalLight position={[4.5, 6, 4.5]} intensity={1.95} color="#fff7e8" />
      <directionalLight ref={rimRef} position={[-4.5, 3, -3]} intensity={2.2} color={specialty.rimHex} />

      <Environment resolution={32} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer form="rect" intensity={2.4} color="#fff9ee" position={[3, 4, 2]} scale={[5, 2.2, 1]} />
          <Lightformer form="rect" intensity={1.8} color="#ee9e23" position={[-4, 2, -3]} scale={[4, 3, 1]} />
        </group>
      </Environment>

      <group ref={rootRef} position={[0, -0.08, 0]}>
        {/* Artisanal Amber Phyto-Dropper Bottle */}
        <group position={[-0.42, 0.05, 0.18]} scale={0.96}>
          <primitive object={dropperScene} />
        </group>

        {/* Carved Basalt Mortar & Pestle with Fresh Medicinal Herbs */}
        <group position={[0.56, -0.34, -0.18]} scale={0.78} rotation={[0, -0.4, 0]}>
          <primitive object={mortarScene} />
        </group>
      </group>

      {/* Delicate Orbiting Botanical Leaves */}
      <group ref={orbitRef}>
        {orbitLeaves.map((lf, idx) => (
          <group
            key={idx}
            position={[Math.cos(lf.angle) * lf.r, lf.y, Math.sin(lf.angle) * lf.r]}
            rotation={[0.45, -lf.angle, 0.35]}
            scale={0.72}
          >
            <primitive object={lf.scene} />
          </group>
        ))}
      </group>
    </>
  );
};

interface ApothecarySanctuary3DProps {
  specialty: SpecialtySpec;
  reducedMotion: boolean;
}

export const ApothecarySanctuary3D: React.FC<ApothecarySanctuary3DProps> = ({
  specialty,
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
      className="mm-apothecary-stage"
      role="img"
      aria-label={` Composição 3D de fitoterapia e naturopatia para ${specialty.title}`}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        dpr={[1, 1.25]}
        style={{ touchAction: 'pan-y' }}
        camera={{ position: [0, 0.55, 4.35], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SanctuaryStage
            specialty={specialty}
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
              maxPolarAngle={Math.PI / 1.95}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};

useGLTF.preload('/models/apothecary-dropper.glb');
useGLTF.preload('/models/stone-mortar.glb');
useGLTF.preload('/models/botanical-leaf.glb');
