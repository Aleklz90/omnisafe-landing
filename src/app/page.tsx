import {
  audienceCommand,
  audienceHeading,
  directionsHeading,
  faqHeading,
  intro,
  principlesCommand,
  principlesHeading,
  processHeading,
  promises,
} from "@/content/site";
import { Audience } from "@/components/Audience";
import { Contact } from "@/components/Contact";
import { Directions } from "@/components/Directions";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Principles } from "@/components/Principles";
import { Reveal } from "@/components/Reveal";
import { Band, CommandBand, SectionHeading, TerminalLine } from "@/components/Shell";
import { Stats } from "@/components/Stats";
import { Steps } from "@/components/Steps";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Band
          as="div"
          innerClassName="flex min-h-14 flex-col justify-center gap-2 px-4 py-4 md:h-20 md:flex-row md:items-center md:justify-between md:px-10 md:py-0"
        >
          {promises.map((line, i) => (
            <TerminalLine key={line} className={i > 0 ? "hidden md:flex" : undefined}>
              {line}
            </TerminalLine>
          ))}
        </Band>

        <Reveal>
          <SectionHeading title={intro.title} lead={intro.lead} leadWidth="max-w-none" />
        </Reveal>
        <Stats />

        <Reveal>
          <SectionHeading
            title={directionsHeading.title}
            lead={directionsHeading.lead}
            leadWidth="max-w-[980px]"
          />
        </Reveal>
        <Directions />

        <Reveal>
          <SectionHeading id="audience" title={audienceHeading.title} lead={audienceHeading.lead} />
        </Reveal>
        <Audience />
        <CommandBand>{audienceCommand}</CommandBand>

        <Reveal>
          <SectionHeading id="process" title={processHeading.title} lead={processHeading.lead} />
        </Reveal>
        <Steps />

        <Reveal>
          <SectionHeading
            id="principles"
            title={principlesHeading.title}
            lead={principlesHeading.lead}
            leadWidth="max-w-[698px]"
          />
        </Reveal>
        <Principles />
        <CommandBand>{principlesCommand}</CommandBand>

        <Reveal>
          <SectionHeading id="faq" title={faqHeading.title} lead={faqHeading.lead} />
        </Reveal>
        <Faq />
        <Band as="div" innerClassName="h-10 md:h-20">
          {null}
        </Band>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
