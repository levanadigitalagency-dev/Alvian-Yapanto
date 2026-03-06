import Image from "next/image";

export default function StatsPhilosophy() {
  return (
    <section className="container mx-auto relative z-10 w-full py-10 px-5 overflow-hidden">

      {/* Mobile Layout */}
      <div className="flex flex-col md:hidden gap-5">

        {/* Top: Stat cards + Image side by side */}
        <div className="grid grid-cols-[1fr_1.1fr] gap-2.5 items-stretch">

          {/* Left: Stat Cards stacked */}
          <div className="flex flex-col gap-2.5">
            <div className="bg-gray-100 text-[#333333] rounded-xl p-3 flex flex-col gap-0.5">
              <h3 className="text-xl font-bold">100%</h3>
              <p className="text-xs font-semibold">Original Writing</p>
              <p className="text-[11px] text-[#555555] leading-snug">
                All work is written manually without plagiarism.
              </p>
            </div>
            <div className="bg-gray-200 text-[#333333] rounded-xl p-3 flex flex-col gap-0.5">
              <h3 className="text-xl font-bold">80+</h3>
              <p className="text-xs font-semibold">Medical Student Assisted</p>
              <p className="text-[11px] text-[#555555] leading-snug">
                Experience supporting students from various medical faculties.
              </p>
            </div>
          </div>

          {/* Right: Image — taller portrait */}
          <div className="relative rounded-2xl overflow-hidden bg-[#f0f0f0]" style={{aspectRatio: '3/4'}}>
            <Image
              src="/img/assets/asset-2.png"
              alt="Alvian Yapanto"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Bottom: Heading + Text */}
        <div>
          <h2 className="text-3xl font-bold text-[#333333] mb-3 leading-tight tracking-tight">
            Academic Writing &amp;<br />Research Support
          </h2>
          <p className="text-[#555555] text-base leading-relaxed">
            My focus is on helping students understand what they are writing, not
            just finishing documents. I aim to support academic work that meets
            faculty standards and ethical guidelines.
          </p>
        </div>

      </div>


      {/* Desktop Layout */}
      <div className="hidden md:flex flex-row items-stretch justify-between gap-6 lg:gap-8">

        {/* Left Column: Stats */}
        <div className="flex flex-col gap-5 order-2 lg:order-1 lg:flex-[1.2]">
          <div className="bg-gray-200 text-[#333333] rounded-3xl p-8 flex flex-col space-y-1 justify-end h-56">
            <h3 className="text-4xl font-medium">100%</h3>
            <p className="text-base font-semibold">Original Writing</p>
            <p className="text-sm leading-relaxed">
              All work is written manually without plagiarism.
            </p>
          </div>
          <div className="bg-gray-300 text-[#333333] rounded-3xl p-8 flex flex-col space-y-1 justify-end h-56">
            <h3 className="text-4xl font-medium">80+</h3>
            <p className="text-base font-semibold">Medical Students Assisted</p>
            <p className="text-sm leading-relaxed">
              Experience supporting students from various medical faculties.
            </p>
          </div>
        </div>

        {/* Middle Column: Central Image */}
        <div className="lg:flex-[1.3] w-full relative order-1 lg:order-2 rounded-3xl overflow-hidden bg-[#efefef] min-h-[360px] lg:min-h-0">
          <Image
            src="/img/assets/asset-2.png"
            alt="Philosophy - Pointing Up"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Column: Text */}
        <div className="lg:flex-[1.5] w-full order-3 flex flex-col justify-center lg:justify-start">
          <p className="text-[#333333] text-base leading-relaxed lg:ml-auto max-w-[45ch]">
            My focus is on helping students understand what
            they are writing, not just finishing documents. I aim
            to support academic work that meets faculty
            standards and ethical guidelines.
          </p>
        </div>

      </div>

    </section>
  );
}
