import { Stethoscope } from "lucide-react";

export default function LogoMarquee() {
  return (
    <section className="container mx-auto relative z-10 w-full py-10 px-5 flex flex-col items-center justify-center">
      <h2 className="text-xl md:text-4xl font-semibold text-[#333333] mb-10">
        Trusted by
      </h2>

      {/* Infinite Logo Marquee */}
      <div className="w-full relative overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] space-x-10 md:space-x-24 px-8 md:px-12">
          {[...Array(14)].map((_, i) => (
            <div key={i} className="flex items-center space-x-1.5 transition-all duration-300 select-none">
              <Stethoscope className="w-5 h-5 md:w-7 md:h-7 text-[#e5095a]" strokeWidth={2.5} />
              <span className="text-lg md:text-2xl font-bold tracking-tight text-[#e5095a] lowercase">halodoc</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
