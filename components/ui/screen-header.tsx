import { ReactNode } from "react";

type ScreenHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
};

export function ScreenHeader({ eyebrow, title, description, aside }: ScreenHeaderProps) {
  return (
    <section className="hud-panel p-7 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-title mt-6 text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/[0.68]">{description}</p>
        </div>
        {aside ? <div>{aside}</div> : null}
      </div>
    </section>
  );
}
