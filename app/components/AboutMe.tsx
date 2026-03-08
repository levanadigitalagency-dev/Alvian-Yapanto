import Image from "next/image";
import { readMarkdown } from "@/lib/content";

interface AboutData {
  image: string;
  heading_mobile: string;
  body: string;
}

export default function AboutMe() {
  const { data, content } = readMarkdown<AboutData>("about/about.md");
  const lines = data.heading_mobile.split("\\n");

  return (
    <section id="about" className="relative z-10 w-full py-10 px-4 overflow-hidden">

      {/* Mobile Layout: stacked */}
      <div className="flex flex-col md:hidden">
        <div className="relative w-full mb-5">
          <Image
            src={data.image}
            alt="Alvian Yapanto"
            width={750}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-[#333333] mb-4 leading-tight tracking-tight">
            {lines.map((line, i) => (
              <span key={i}>{line}{i < lines.length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="text-[#555555] text-base leading-relaxed">
            {content}
          </p>
        </div>
      </div>

      {/* Desktop Layout: two-column */}
      <div className="hidden md:grid grid-cols-2 items-center gap-12">
        <div className="text-left z-10 lg:self-end">
          <h2 className="text-5xl font-bold text-[#333333] mb-4 tracking-tight">
            About Me
          </h2>
          <p className="text-[#333333] text-base leading-relaxed max-w-prose">
            {content}
          </p>
        </div>
        <div className="relative w-full aspect-3/2">
          <Image
            src={data.image}
            alt="Alvian Yapanto - About"
            fill
            className="object-cover"
          />
        </div>
      </div>

    </section>
  );
}
