import { contact } from "@/content/site";
import { Band } from "./Shell";

export function Contact() {
  return (
    <Band id="contact">
      <div className="flex flex-col items-start gap-2 px-4 py-10 md:px-10 md:py-20">
        <h2 className="bg-neutral-0 px-2 type-h2 text-neutral-80">{contact.title}</h2>
        <p className="max-w-[840px] type-h2 text-neutral-30">{contact.lead}</p>
      </div>

      <ul className="grid border-t border-line md:grid-cols-2">
        {contact.channels.map((c, i) => (
          <li
            key={c.name}
            className={i > 0 ? "border-t border-line md:border-t-0 md:border-l" : undefined}
          >
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex h-16 items-center justify-between gap-4 px-4 transition-colors hover:bg-accent hover:text-neutral-100 md:h-20 md:px-10"
            >
              <span className="flex flex-wrap gap-x-2 type-h4">
                <span>{c.name}</span>
                <span className="text-neutral-30 group-hover:text-neutral-100">{c.handle}</span>
              </span>
              {/* TODO(asset): swap for Figma icons/Right */}
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden
                className="shrink-0 transition-transform group-hover:translate-x-1"
              >
                <path d="M6 16h20m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="2" />
              </svg>
            </a>
          </li>
        ))}
      </ul>

      {/* TODO(asset): the design has a 1164×183 vector wordmark here; this text
          stands in until it is exported from Figma. */}
      <p
        aria-hidden
        className="overflow-hidden border-t border-line px-4 pt-10 font-mono text-[15vw] leading-[0.8] font-semibold text-neutral-90 uppercase select-none md:px-10 md:pt-20 xl:text-[212px]"
      >
        OmniSafe_
      </p>
    </Band>
  );
}
