import { audience } from "@/content/site";
import { Band } from "./Shell";

export function Audience() {
  return (
    <Band as="div">
      {/* Mobile: two columns, row by row, ID above the label.
          md+: three columns, column by column, ID beside the label. */}
      <ul className="grid grid-cols-2 overflow-hidden md:grid-flow-col md:grid-cols-3 md:grid-rows-4">
        {audience.map(([id, label]) => (
          <li
            key={id}
            className="-mt-px -ml-px flex min-h-[92px] flex-col gap-2 border-t border-l border-line px-3 py-4 transition-colors hover:bg-neutral-90 md:flex-row md:items-start md:px-10 md:py-6"
          >
            <span className="type-mono whitespace-nowrap text-accent md:leading-6">{id}</span>
            <span className="type-h4 md:mt-auto md:flex-1 md:self-end">{label}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}
