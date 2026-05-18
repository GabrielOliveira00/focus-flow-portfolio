type FocusRingProps = {
  value: number;
  label: string;
  caption: string;
};

export function FocusRing({ value, label, caption }: FocusRingProps) {
  const angle = `${value * 3.6}deg`;

  return (
    <div className="hud-panel flex h-full flex-col items-center justify-center p-6">
      <div
        className="relative flex h-56 w-56 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(from 220deg, rgba(74,213,255,0.95) 0deg, rgba(147,140,255,0.92) ${angle}, rgba(255,255,255,0.08) ${angle}, rgba(255,255,255,0.08) 360deg)`
        }}
      >
        <div className="absolute inset-[18px] rounded-full bg-deep/95" />
        <div className="absolute inset-[30px] rounded-full border border-white/10 bg-[radial-gradient(circle_at_top,rgba(110,231,255,0.12),transparent_60%)] animate-floatSlow" />
        <div className="relative z-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/[0.42]">{label}</p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-hud text-white">
            {value}
          </p>
          <p className="mt-2 text-sm text-white/[0.55]">{caption}</p>
        </div>
      </div>
    </div>
  );
}
