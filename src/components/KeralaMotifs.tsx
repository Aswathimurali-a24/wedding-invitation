type Props = {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
  motif?: string;
  lit?: boolean;
};

const getFlip = (flipX?: boolean, flipY?: boolean) => {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  if (sx === 1 && sy === 1) return undefined;
  return `scale(${sx}, ${sy})`;
};

export function AntiqueBorderWeave({ className }: Props) {
  return (
    <div
      className={className}
      style={{
        height: 14,
        background: 'repeating-linear-gradient(90deg, #E9B44C 0 12px, #7C151B 12px 24px)',
        borderTop: '2px solid #E9B44C',
        borderBottom: '2px solid #E9B44C',
      }}
    />
  );
}

export function AntiqueCornerMandala({ className, flipX, flipY }: Props) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" style={{ transform: getFlip(flipX, flipY) }}>
      <circle cx="50" cy="50" r="44" stroke="#E9B44C" strokeWidth="2" />
      <circle cx="50" cy="50" r="32" stroke="#E9B44C" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="50" cy="50" r="18" fill="#E9B44C" opacity="0.25" />
      <circle cx="50" cy="50" r="8" fill="#E9B44C" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <circle key={a} cx={50 + 38 * Math.cos((a * Math.PI) / 180)} cy={50 + 38 * Math.sin((a * Math.PI) / 180)} r="5" fill="#E9B44C" />
      ))}
    </svg>
  );
}

export function AntiqueGaneshaSeal({ className }: Props) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '9999px',
        background: '#FBF1DA',
        color: '#7C151B',
        fontSize: 42,
        fontWeight: 'bold',
      }}
    >
      ॐ
    </div>
  );
}

export function PurnaKalasham({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 60 80" fill="none">
      <ellipse cx="30" cy="72" rx="18" ry="6" fill="#E9B44C" />
      <path d="M15 35 C15 60 20 68 30 68 C40 68 45 60 45 35 L30 28 Z" fill="#E9B44C" />
      <rect x="24" y="18" width="12" height="12" fill="#E9B44C" />
      <path d="M30 18 C25 5 15 8 18 2 C25 6 28 8 30 2 C32 8 35 6 42 2 C45 8 35 5 30 18 Z" fill="#2E7D32" />
    </svg>
  );
}

export function HangingLotusCanopy({ className }: Props) {
  return (
    <div className={className} style={{ textAlign: 'center', fontSize: 28, letterSpacing: 8 }}>
      🌸 🌸 🌸 🌸 🌸
    </div>
  );
}

export function HangingLotusDrop({ className }: Props) {
  return (
    <div className={className} style={{ textAlign: 'center', fontSize: 26 }}>
      🌸
      <div style={{ width: 2, height: 30, background: '#E9B44C', margin: '0 auto' }} />
      🪔
    </div>
  );
}

export function HangingThookkuvilakku({ className, lit }: Props) {
  return <div className={className} style={{ textAlign: 'center', fontSize: 54 }}>{lit ? '🪔✨' : '🪔'}</div>;
}

export function LotusDivider({ className }: Props) {
  return (
    <div className={className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#E9B44C' }}>
      <span>———</span>
      <span style={{ fontSize: 24 }}>🪷</span>
      <span>———</span>
    </div>
  );
}

export function ThaliyolaBindingEyelet({ className }: Props) {
  return (
    <div className={className} style={{ width: 22, height: 22, borderRadius: '50%', border: '3px solid #E9B44C', background: '#7C151B' }} />
  );
}

export function AntiqueCeremonyMotif({ motif }: Props) {
  const map: Record<string, string> = {
    lamp: '🪔',
    flower: '🌸',
    kalash: '🏺',
    music: '🎶',
    food: '🍌',
    wedding: '💍',
  };
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 9999,
        background: '#F4DFB4',
        border: '1px solid #E9B44C',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
      }}
    >
      {map[motif || 'lamp'] || '🌸'}
    </div>
  );
}
