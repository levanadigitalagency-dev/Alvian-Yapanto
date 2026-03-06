import Image from "next/image";

export default function AcademicServices() {
  return (
    <section id="works" className="container mx-auto relative w-full px-5 py-10">

      {/* Header row */}
      <div className="text-[#333333] flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="mb-1 text-base">Academic Services</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Medical Faculty<br />
            Thesis Assistance
          </h2>
        </div>
        <div className="lg:max-w-sm">
          <p className="text-base leading-relaxed text-left lg:text-right">
            Guidance for medical students in preparing their thesis, including topic selection, literature review, discussion, and writing improvement.
          </p>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full border border-[#333333]/30 rounded-3xl p-5 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 bg-transparent relative overflow-hidden">

        {/* Left Content */}
        <div className="flex-1 flex flex-col relative z-10">
          <div className="text-[#333333]">
            <h3 className="text-2xl md:text-3xl font-bold">
              Skripsi Fakultas Kedokteran
            </h3>
            <p className="text-base md:text-lg mt-1">
              Thesis Support for Medical Students
            </p>
          </div>

          {/* Stats */}
          <div className="text-[#333333] mt-8 lg:mt-24 flex flex-row gap-8 lg:gap-16">
            <div>
              <h4 className="text-3xl font-medium mb-1">100%</h4>
              <p className="text-base">Trusted</p>
            </div>
            <div>
              <h4 className="text-3xl font-medium mb-1">100%</h4>
              <p className="text-base">Original Writing</p>
            </div>
          </div>
        </div>

        {/* Right Content / Image */}
        <div className="w-full lg:max-w-[500px] relative min-h-[220px] md:min-h-[320px] lg:min-h-0 lg:aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-200">
          <Image
            src="/img/assets/asset-1.png"
            alt="Thesis Assistance Writing"
            fill
            className="object-cover object-center"
          />
        </div>

      </div>

    </section>
  );
}
