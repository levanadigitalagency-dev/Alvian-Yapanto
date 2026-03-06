import Image from "next/image";
import { readMarkdown } from "@/lib/content";

interface ServiceData {
  section_label: string;
  title_line1: string;
  title_line2: string;
  description: string;
  service_title_id: string;
  service_title_en: string;
  image: string;
  stats: { value: string; label: string }[];
}

export default function AcademicServices() {
  const { data } = readMarkdown<ServiceData>("services/services.md");

  return (
    <section id="works" className="relative w-full px-5 py-10">

      {/* Header row */}
      <div className="text-[#333333] flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="mb-1 text-base">{data.section_label}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {data.title_line1}<br />
            {data.title_line2}
          </h2>
        </div>
        <div className="lg:max-w-sm">
          <p className="text-base leading-relaxed text-left lg:text-right">
            {data.description}
          </p>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full border border-[#333333]/30 rounded-3xl p-5 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 bg-transparent relative overflow-hidden">

        {/* Left Content */}
        <div className="flex-1 flex flex-col relative z-10">
          <div className="text-[#333333]">
            <h3 className="text-2xl md:text-3xl font-bold">
              {data.service_title_id}
            </h3>
            <p className="text-base md:text-lg mt-1">
              {data.service_title_en}
            </p>
          </div>

          {/* Stats */}
          <div className="text-[#333333] mt-8 lg:mt-24 flex flex-row gap-8 lg:gap-16">
            {data.stats?.map((stat, i) => (
              <div key={i}>
                <h4 className="text-3xl font-medium mb-1">{stat.value}</h4>
                <p className="text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content / Image */}
        <div className="w-full lg:max-w-[500px] relative min-h-[220px] md:min-h-[320px] lg:min-h-0 lg:aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-200">
          <Image
            src={data.image}
            alt={data.service_title_en}
            fill
            className="object-cover object-center"
          />
        </div>

      </div>

    </section>
  );
}
