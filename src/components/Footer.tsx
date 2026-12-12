import { footer } from "@/content/site";
import { Band, TerminalLine } from "./Shell";

export function Footer() {
  return (
    <Band
      as="footer"
      className="border-b"
      innerClassName="flex flex-col gap-3 px-4 py-5 md:h-20 md:flex-row md:items-center md:justify-between md:px-10 md:py-0"
    >
      <TerminalLine className="[&>span:first-child]:whitespace-normal">
        {footer.copyright}
      </TerminalLine>
      <ul className="flex gap-6 type-body text-[#8a8f85]">
        {footer.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="transition-colors hover:text-neutral-0">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </Band>
  );
}
