import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  as?: "h1" | "h2";
  children?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, as: Tag = "h2", children, className = "" }: Props) {
  return (
    <div className={`max-w-2xl ${className}`} data-reveal>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag className={`mt-4 ${Tag === "h1" ? "text-[2.1rem] sm:text-6xl lg:text-7xl" : "text-3xl sm:text-5xl"} leading-[1.12] break-words`}>
        {title}
      </Tag>
      {children ? <div className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{children}</div> : null}
    </div>
  );
}
