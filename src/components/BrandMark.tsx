import React, { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';

interface BrandMarkProps {
  size?: number;
  variant?: 'color' | 'light' | 'dark';
  className?: string;
}

/**
 * Official Vector Emblem of Clínica Muana Milunga:
 * 13 Cerulean Botanical Leaves (#0B8AD9) + Vital Amber Figure & Cradling Hands (#EE9E23)
 */
export const MuanaMilungaMark: React.FC<BrandMarkProps> = React.memo(
  ({ size = 44, variant = 'color', className }) => {
    const leafFill =
      variant === 'light' ? '#38A9EC' : variant === 'dark' ? '#143A2F' : 'var(--mm-leaves)';
    const careFill =
      variant === 'light' ? '#F5B44B' : variant === 'dark' ? '#A9431E' : 'var(--mm-care)';

    return (
      <svg
        width={size}
        height={Math.round(size * 0.93)}
        viewBox="0 0 200 186"
        role="img"
        aria-label="Símbolo oficial Clínica Muana Milunga"
        className={className}
      >
        <g fill={leafFill}>
          <path d="M100 50 C90 40 90 26 100 15 C110 26 110 40 100 50 Z" />
          <path d="M88 33 C73 28 67 16 71 3 C85 9 94 20 88 33 Z" />
          <path d="M112 33 C127 28 133 16 129 3 C115 9 106 20 112 33 Z" />
          <path d="M89 53 C74 49 68 39 71 27 C84 30 92 41 89 53 Z" />
          <path d="M111 53 C126 49 132 39 129 27 C116 30 108 41 111 53 Z" />
          <path d="M71 48 C54 49 43 40 41 26 C56 25 69 34 71 48 Z" />
          <path d="M129 48 C146 49 157 40 159 26 C144 25 131 34 129 48 Z" />
          <path d="M82 70 C65 71 54 62 52 49 C67 48 80 56 82 70 Z" />
          <path d="M118 70 C135 71 146 62 148 49 C133 48 120 56 118 70 Z" />
          <path d="M58 80 C40 83 28 75 24 61 C39 58 54 66 58 80 Z" />
          <path d="M142 80 C160 83 172 75 176 61 C161 58 146 66 142 80 Z" />
          <path d="M78 102 C62 105 51 97 49 84 C64 81 76 89 78 102 Z" />
          <path d="M122 102 C138 105 149 97 151 84 C136 81 124 89 122 102 Z" />
        </g>
        <g fill={careFill}>
          <ellipse cx="100" cy="65" rx="8.8" ry="9.5" />
          <path d="M101 180 C98 160 81 143 82 119 C83 98 96 84 123 78 C106 89 96 102 95 120 C94 140 104 156 101 180 Z" />
          <path d="M77 78 C91 82 97 88 100 94 C95 97 92 99 89 102 C87 92 83 84 77 78 Z" />
          <path d="M105 99 C117 112 116 134 100 151 C98 148 97 145 98 142 C106 129 107 114 100 105 C102 102 103.5 100.5 105 99 Z" />
          <path d="M91 179 C59 177 34 154 32 119 C31 106 33 96 37 92 C40 89 44 92 43 99 C41 111 44 126 53 137 C50 128 49 119 50 113 C51 109 55 110 57 115 C61 125 68 134 78 143 C85 150 90 162 91 179 Z" />
          <path d="M109 179 C141 177 166 154 168 119 C169 106 167 96 163 92 C160 89 156 92 157 99 C159 111 156 126 147 137 C150 128 151 119 150 113 C149 109 145 110 143 115 C139 125 132 134 122 143 C115 150 110 162 109 179 Z" />
        </g>
      </svg>
    );
  }
);

interface BotanicalPreloaderProps {
  visible: boolean;
  reducedMotion: boolean;
  onComplete: () => void;
}

export const BotanicalPreloader: React.FC<BotanicalPreloaderProps> = ({
  visible,
  reducedMotion,
  onComplete,
}) => {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const { active, progress } = useProgress();
  const [minElapsed, setMinElapsed] = useState(false);
  const [forceDone, setForceDone] = useState(false);
  const [exiting, setExiting] = useState(false);
  const startedExit = useRef(false);

  useEffect(() => {
    if (!visible) return;
    startedExit.current = false;
    setExiting(false);
    setMinElapsed(false);
    setForceDone(false);

    const tMin = window.setTimeout(() => setMinElapsed(true), reducedMotion ? 160 : 720);
    const tMax = window.setTimeout(() => setForceDone(true), 2200);
    return () => {
      window.clearTimeout(tMin);
      window.clearTimeout(tMax);
    };
  }, [visible, reducedMotion]);

  useEffect(() => {
    if (!visible || startedExit.current) return;
    const ready = (!active && progress >= 80) || forceDone || minElapsed;
    if (!minElapsed || !ready) return;

    startedExit.current = true;
    if (reducedMotion) {
      onCompleteRef.current();
      return;
    }
    setExiting(true);
    const tOut = window.setTimeout(() => onCompleteRef.current(), 520);
    return () => window.clearTimeout(tOut);
  }, [visible, minElapsed, active, progress, forceDone, reducedMotion]);

  if (!visible) return null;

  const pct = Math.min(100, Math.round(!active ? 100 : Math.max(24, progress)));
  const r = 74;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <div
      className={`mm-preloader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="A carregar Clínica Muana Milunga"
    >
      <div className="mm-preloader-stage">
        <div className="mm-preloader-medallion">
          <div className="mm-preloader-glow" aria-hidden="true" />
          <svg className="mm-preloader-ring" viewBox="0 0 164 164" aria-hidden="true">
            <circle
              cx="82"
              cy="82"
              r={r}
              fill="none"
              stroke="rgba(247, 244, 238, 0.14)"
              strokeWidth="1.2"
            />
            <circle
              cx="82"
              cy="82"
              r={r}
              fill="none"
              stroke="#EE9E23"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              className="mm-preloader-arc"
            />
          </svg>
          <MuanaMilungaMark size={74} variant="light" />
        </div>

        <div className="mm-preloader-copy">
          <span className="mm-preloader-title">Clínica Muana Milunga</span>
          <span className="mm-preloader-sub">
            CONSULTÓRIO DE MEDICINA NATURAL &amp; ECOGRAFIAS
          </span>
          <span className="mm-preloader-meta">
            EX-COMBATENTES · VIANA · LUANDA ({pct}%)
          </span>
        </div>
      </div>
    </div>
  );
};
