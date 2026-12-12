import type { ReactNode } from "react";

/**
 * Page rail: a full-width horizontal rule with a 1280px column bounded by
 * vertical rules, 80px gutters at 1440 (Figma: px-80 + bordered inner frame).
 */
export function Band({
  id,
  children,
  className = "",
  innerClassName = "",
  as: Tag = "section",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  as?: "section" | "div" | "footer";
}) {
  return (
    <Tag id={id} className={`border-t border-line px-4 md:px-10 xl:px-20 ${className}`}>
      <div className={`mx-auto max-w-[1280px] border-x border-line ${innerClassName}`}>
        {children}
      </div>
    </Tag>
  );
}

/** Blinking block cursor used after terminal-style lines. */
export function Cursor() {
  return (
    <span
      aria-hidden
      className="inline-block h-6 w-2.5 shrink-0 animate-blink bg-neutral-10"
    />
  );
}

/** `$ command --flag` line with a block cursor. */
export function TerminalLine({
  children,
  cursor = true,
  className = "",
}: {
  children: ReactNode;
  cursor?: boolean;
  className?: string;
}) {
  return (
    <p className={`type-mono flex items-center gap-1 text-neutral-20 ${className}`}>
      <span className="min-w-0 truncate">{children}</span>
      {cursor && <Cursor />}
    </p>
  );
}

/** 80px band holding a single terminal line. */
export function CommandBand({ children }: { children: ReactNode }) {
  return (
    <Band as="div" innerClassName="flex h-14 items-center px-4 md:h-20 md:px-10">
      <TerminalLine>{children}</TerminalLine>
    </Band>
  );
}

/** Section heading: highlighted title chip + grey lead in the same H2 style. */
export function SectionHeading({
  id,
  title,
  lead,
  leadWidth = "max-w-[800px]",
}: {
  id?: string;
  title: string;
  lead?: string | readonly string[];
  leadWidth?: string;
}) {
  const lines = typeof lead === "string" ? [lead] : lead;
  return (
    <Band id={id} innerClassName="flex flex-col items-start gap-2 px-4 py-10 md:px-10 md:py-20">
      <h2 className="type-h2 bg-neutral-0 px-2 text-neutral-80">{title}</h2>
      {lines && (
        <p className={`type-h2 text-neutral-30 ${leadWidth}`}>
          {lines.map((line, i) => (
            <span key={i} className={lines.length > 1 ? "block" : undefined}>
              {line}
            </span>
          ))}
        </p>
      )}
    </Band>
  );
}
