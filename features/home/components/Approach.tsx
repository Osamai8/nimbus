import { castleImage } from "@/assets/images";
import { SectionMarker } from "@/components/SectionMarker";
import Image from "next/image";

export const Approach = () => {
    return (
        <section id="approach" className="approach min-h-225 bg-charcoal " aria-labelledby="approach-title">
            <div className="content-shell grounds__shell">
                <SectionMarker number="02" label="Appraoch" />
                <div className="grid grid-cols-[0.7fr_1.3fr] gap-[8vw] py-32.5 max-[700px]:block max-[700px]:min-h-0 max-[700px]:px-[6vw] max-[700px]:py-21.25">
                    <div className="relative z-2 max-w-117.5">
                        <p className="mb-4.25 text-[10px] uppercase tracking-[0.2em] text-brass">The approach</p>
                        <h2 className="font-serif text-[clamp(48px,7vw,92px)] leading-[0.9] tracking-[-0.045em] text-brass">
                            The last mile
                            <br />
                            <em className="italic text-[#cfc7b7]">is the beginning.</em>
                        </h2>
                        <p className="mt-7 max-w-90 text-[15px] leading-[1.7] text-[#bdb8ad]">
                            Leave the road at the valley floor. A private lift carries you through
                            the weather, across the old bridge, and into another rhythm.
                        </p>
                    </div>
                    <div className="relative min-h-150 overflow-hidden bg-[#202723] max-[700px]:mt-16.25 max-[700px]:min-h-97.5">
                        <div className="absolute left-[-10%] top-[35%] z-1 h-[25%] w-[58%] rounded-full bg-[rgba(239,235,224,0.13)] blur-[18px]" />
                        <div className="absolute bottom-[12%] right-[-20%] z-1 h-[30%] w-[65%] rounded-full bg-[rgba(239,235,224,0.13)] blur-[18px]" />
                        <Image
                            src={castleImage}
                            alt="The castle emerging through clouds"
                            fill
                            sizes="(max-width: 768px) 100vw, 60vw"
                            className="object-cover opacity-[0.65]"
                        />
                        <div className="absolute bottom-[27%] left-[10%] z-2 h-px w-[80%] -rotate-6 bg-brass opacity-80" />
                        <div className="absolute bottom-[8%] left-[7%] right-[7%] z-3 flex justify-between text-[9px] uppercase tracking-[0.16em] text-[#d6cbb9] max-[700px]:text-[8px]">
                            <span>01 — Ascend</span>
                            <span>02 — Cross</span>
                            <span>03 — Arrive</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}