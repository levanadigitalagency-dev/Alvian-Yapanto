import Image from "next/image";
import { Stethoscope } from "lucide-react";

export interface LogoItem {
  name: string;
  image?: string;
}

export interface LogoMarqueeData {
  title: string;
  list: LogoItem[];
}

export default function LogoMarquee({ data }: { data: LogoMarqueeData }) {
  // If list is empty or undefined, render nothing or a fallback
  if (!data?.list || data.list.length === 0) return null;

  // Duplicate the list enough times to ensure a smooth infinite scroll effect
  const repeatedLogos = Array(10).fill(data.list).flat();

  return (
    <section className="relative z-10 w-full py-10 flex flex-col items-center justify-center -mt-4 md:mt-0">
      <h2 className="text-xl md:text-3xl font-semibold text-[#333333] mb-8 md:mb-10 text-center px-5 md:px-20">
        {data.title}
      </h2>

      {/* Infinite Logo Marquee */}
      <div className="w-full relative overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] space-x-10 md:space-x-16 px-5 md:px-8 items-center">
          {repeatedLogos.map((item, i) => (
            <div key={i} className="flex items-center transition-all duration-300 select-none opacity-60 hover:opacity-100 grayscale hover:grayscale-0">
              {item.image ? (
                <div className="relative h-14 w-32 md:h-20 md:w-48 flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <span className="text-xl md:text-3xl font-bold tracking-tight text-[#555] lowercase">{item.name}</span>
              )}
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
