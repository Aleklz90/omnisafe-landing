import { audience } from "@/content/site";
import { Band } from "./Shell";

export function Audience() {
  return (
    <Band as="div">
      <ul className="grid overflow-hidden md:grid-flow-col md:grid-cols-3 md:grid-rows-4">
        {audience.map(([id, label]) => (
          <li
            key={id}
            className="group -mt-px -ml-px flex min-h-[92px] items-start gap-2 border-t border-l border-line px-4 py-6 transition-colors hover:bg-neutral-90 md:px-10"
          >
            <span className="type-mono whitespace-nowrap text-accent">{id}</span>
            <span className="type-h4 mt-auto flex-1 self-end">{label}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}
