export default function Education() {
  return (
    <section className="container mx-auto relative w-full py-10 px-5">
      <h2 className="text-4xl md:text-5xl font-bold text-[#333333] mb-8">
        Education
      </h2>

      <div className="relative w-full">
        {/* Desktop Horizontal line */}
        <div className="hidden md:block absolute top-[11px] left-3 right-0 h-[1px] border-t border-zinc-300" />

        {/* Mobile Vertical line */}
        <div className="md:hidden absolute top-3 left-[11px] w-[1px] h-full border-l border-zinc-300" />

        <div className="relative z-10 flex flex-col md:flex-row gap-0 md:gap-4 lg:gap-10 w-full">

          {/* Timeline Item 1 */}
          <div className="flex-1 relative flex flex-row md:flex-col gap-6 md:gap-0">
            {/* Node */}
            <div className="shrink-0 relative">
              <div className="w-6 h-6 rounded-full border-2 border-[#333333] flex items-center justify-center md:mb-2 relative z-10">
                <div className="w-4 h-4 rounded-full bg-[#333333]" />
              </div>
            </div>

            {/* Content */}
            <div className="pb-10 md:pb-0 flex-1 pt-1 md:pt-0">
              <div className="mb-2 text-[#333333] text-sm md:text-lg">
                Aug 2020 - Apr 2024
              </div>
              <div className="bg-white space-y-1 p-3.5 rounded-[6px] shadow-xl w-full text-[#333333]">
                <h4 className="font-bold text-base leading-snug">
                  Bachelor of Medicine, Faculty of Medicine, Universitas YARSI
                </h4>
                <p className="text-base text-[#333333]">
                  Valedictorian, Graduated with Honor: GPA: 3.79
                </p>
                <p className="font-semibold text-base text-[#333333]">DKI Jakarta</p>
              </div>
            </div>
          </div>

          {/* Timeline Item 2 */}
          <div className="flex-1 relative flex flex-row md:flex-col gap-6 md:gap-0">
            {/* Node */}
            <div className="shrink-0 relative">
              <div className="w-6 h-6 rounded-full border-2 border-[#333333] flex items-center justify-center md:mb-2 relative z-10">
                <div className="w-4 h-4 rounded-full bg-[#333333]" />
              </div>
            </div>

            {/* Content */}
            <div className="pb-10 md:pb-0 flex-1 pt-1 md:pt-0">
              <div className="mb-2 text-[#333333] text-sm md:text-lg">
                Expected Graduation Nov 2025
              </div>
              <div className="bg-white space-y-1 p-3.5 rounded-[6px] shadow-xl w-full text-[#333333]">
                <h4 className="font-bold text-base leading-snug">
                  Clinical Year, Faculty of Medicine, Universitas YARSI
                </h4>
                <p className="font-semibold text-base text-[#333333]">DKI Jakarta</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
