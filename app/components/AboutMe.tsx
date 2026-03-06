import Image from "next/image";

export default function AboutMe() {
  return (
    <section id="about" className="container mx-auto relative z-10 w-full py-10 px-5  overflow-hidden">

      {/* Mobile Layout: stacked */}
      <div className="flex flex-col md:hidden gap-y-4">

        {/* Image — right aligned, portrait, object-contain to avoid cropping */}
        <div className="relative w-full">
          <Image
            src="/img/assets/asset-3.png"
            alt="Alvian Yapanto"
            width={750}
            height={800}
            className="w-full h-auto"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-4xl font-bold text-[#333333] mb-4 leading-tight tracking-tight">
            Medical Graduate<br />Based in Jakarta
          </h2>
          <p className="text-[#555555] text-base leading-relaxed">
            I am a medical graduate with an interest in academic research and scientific
            writing. I work closely with medical students to help them prepare theses,
            research papers, and academic reports in a clear and structured way.
          </p>
        </div>

      </div>


      {/* Desktop Layout: two-column */}
      <div className="hidden md:grid grid-cols-2 items-center gap-12">

        {/* Left side: Text Content */}
        <div className="text-left z-10 lg:self-end">
          <h2 className="text-5xl font-bold text-[#333333] mb-4 tracking-tight">
            About Me
          </h2>
          <p className="text-[#333333] text-base leading-relaxed max-w-prose">
            I am a medical graduate with an interest in academic research and scientific writing. I
            work closely with medical students to help them prepare theses, research papers, and
            academic reports in a clear and structured way.
          </p>
        </div>

        {/* Right side: Image */}
        <div className="relative w-full aspect-3/2">
          <Image
            src="/img/assets/asset-3.png"
            alt="Alvian Yapanto - About"
            fill
            className="object-cover"
          />
        </div>

      </div>

    </section>
  );
}
