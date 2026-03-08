import Image from "next/image";
import { readMarkdown } from "@/lib/content";

interface StatCard {
  value: string;
  label: string;
  description: string;
}

interface StatsData {
  image: string;
  heading: string;
  description: string;
  cards: StatCard[];
}

export default function StatsPhilosophy() {
  const { data } = readMarkdown<StatsData>("stats/stats.md");
  const { image, heading, description, cards } = data;
  const headingLines = heading.split("\\n");

  return (
    <section className="relative z-10 w-full py-10 px-4 overflow-hidden">

      {/* Mobile Layout */}
      <div className="flex flex-col md:hidden gap-5">
        <div className="grid grid-cols-[1fr_1.1fr] gap-2.5 items-stretch">
          <div className="flex flex-col gap-2.5">
            {cards.map((card, i) => (
              <div key={i} className={`${i === 0 ? "bg-gray-100" : "bg-gray-200"} text-[#333333] rounded-xl p-3 flex flex-col gap-0.5`}>
                <h3 className="text-xl font-bold">{card.value}</h3>
                <p className="text-xs font-semibold">{card.label}</p>
                <p className="text-[11px] text-[#555555] leading-snug">{card.description}</p>
              </div>
            ))}
          </div>
          <div className="relative rounded-2xl overflow-hidden bg-[#f0f0f0]" style={{ aspectRatio: "3/4" }}>
            <Image src={image} alt="Stats section" fill className="object-cover object-top" />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-[#333333] mb-3 leading-tight tracking-tight">
            {headingLines.map((line, i) => (
              <span key={i}>{line}{i < headingLines.length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="text-[#555555] text-base leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex flex-row items-stretch justify-between gap-6 lg:gap-8">
        <div className="flex flex-col gap-5 order-2 lg:order-1 lg:flex-[1.2]">
          {cards.map((card, i) => (
            <div key={i} className={`${i === 0 ? "bg-gray-200" : "bg-gray-300"} text-[#333333] rounded-3xl p-8 flex flex-col space-y-1 justify-end h-56`}>
              <h3 className="text-4xl font-medium">{card.value}</h3>
              <p className="text-base font-semibold">{card.label}</p>
              <p className="text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
        <div className="lg:flex-[1.3] w-full relative order-1 lg:order-2 rounded-3xl overflow-hidden bg-[#efefef] min-h-[360px] lg:min-h-0">
          <Image src={image} alt="Stats section" fill className="object-cover" />
        </div>
        <div className="lg:flex-[1.5] w-full order-3 flex flex-col justify-center lg:justify-start">
          <p className="text-[#333333] text-base leading-relaxed lg:ml-auto max-w-[45ch]">{description}</p>
        </div>
      </div>

    </section>
  );
}
