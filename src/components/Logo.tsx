/**
 * TODO(asset): the mark is a stand-in. Export "Logo2 / Знак" (32×32 SVG) from
 * Figma to public/assets/logo.svg and render it here instead.
 */
export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3 lg:py-[5px]" aria-label="OmniSafe">
      <span aria-hidden className="grid size-8 place-items-center bg-accent">
        <span className="size-3.5 border-[3px] border-neutral-100" />
      </span>
      <span className="font-mono text-2xl leading-[1.45] font-bold text-neutral-5 uppercase">
        OmniSafe_
      </span>
    </a>
  );
}
