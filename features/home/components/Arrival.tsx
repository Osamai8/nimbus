import { castleImage } from "@/assets/images";
import { ArrowRight, ArrowDown } from "lucide-react";
import Image from "next/image";

export const Arrival = () => {
    return (
        <section id="arrival" className="relative flex min-h-svh items-end overflow-hidden px-[8vw] pb-[13vh] max-[700px]:px-[6vw] max-[700px]:pb-[16vh]">
            <Image
                src={castleImage}
                alt="Nimbus castle floating above the clouds"
                fill
                priority
                className="object-cover object-center max-[700px]:object-[60%_center]"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,11,10,0.76),rgba(10,11,10,0.12)_68%),linear-gradient(0deg,rgba(10,11,10,0.72),transparent_55%)]" />
            <div className="relative max-w-[650px]">
                <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">A hotel above the weather</p>
                <h1 className="font-serif text-[clamp(60px,9vw,130px)] leading-[0.84] tracking-[-0.045em] max-[700px]:text-[64px]">
                    Come away
                    <br />
                    <em className="italic text-[#cfc7b7]">to the quiet.</em>
                </h1>
                <p className="my-[34px] max-w-[350px] text-[15px] leading-[1.65] text-[#c1bbae]">
                    Nimbus is a small hotel suspended between sky and stone, where time
                    moves at the pace of the clouds.
                </p>
                <button className="inline-flex items-center gap-3 border border-brass bg-brass px-[18px] py-[14px] text-[10px] uppercase tracking-[0.13em] text-charcoal transition-colors hover:bg-[#d0b47f]">
                    Plan your stay <ArrowRight size={16} />
                </button>
            </div>
            <a href="#approach" className="absolute bottom-[45px] right-[5vw] flex items-center gap-3 text-[9px] uppercase tracking-[0.16em] text-[#bcb7ad] [writing-mode:vertical-rl] max-[700px]:right-[6vw]">
                <span>Scroll to arrive</span>
                <ArrowDown className="text-brass" size={16} />
            </a>
        </section>
    );
}