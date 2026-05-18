type PanelHeadingProps = {
  label: string;
  title: string;
  description?: string;
};

export function PanelHeading({ label, title, description }: PanelHeadingProps) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/[0.38]">{label}</p>
      <h2 className="section-title mt-3 text-2xl font-semibold">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-7 text-white/[0.58]">{description}</p> : null}
    </div>
  );
}
