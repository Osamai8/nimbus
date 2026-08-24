"use client"

import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Room, rooms } from "../assets/rooms";



function RoomModal({ room, close }: { room: Room; close: () => void }) {
    return (
        <div className="fixed inset-0 z-30 grid place-items-center bg-[rgba(10,10,10,0.8)] p-5" role="presentation" onMouseDown={close}>
            <div
                className="relative max-h-[90vh] w-full max-w-[720px] overflow-auto bg-ivory text-charcoal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="room-title"
                onMouseDown={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute right-[14px] top-[14px] border-0 bg-ivory p-2 text-charcoal"
                    onClick={close}
                    aria-label="Close room details"
                >
                    <X />
                </button>
                <Image
                    src="/nimbus-chamber.png"
                    alt="Interior of the Nimbus chamber"
                    width={720}
                    height={420}
                    className="block h-auto w-full"
                />
                <div className="p-[30px] max-[700px]:p-[22px]">
                    <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">
                        {room.tier} chamber · {room.size}
                    </p>
                    <h3 id="room-title" className="font-serif text-[44px] font-normal max-[700px]:text-[37px]">{room.name}</h3>
                    <p className="my-[14px] max-w-[470px] leading-[1.6] text-[#665f55]">{room.copy}</p>
                    <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-3 p-[10px_0_30px] text-[11px]">
                        {room.amenities.map((item) => (
                            <li key={item} className="flex items-center gap-[7px]">
                                <Check className="text-sage" size={15} />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center justify-between border-t border-[rgba(23,24,23,0.18)] pt-5 max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-[15px]">
                        <strong className="font-serif text-[21px] font-normal">
                            {room.price} <small className="ml-1 font-sans text-[10px] text-[#746d63]">/ night</small>
                        </strong>
                        <a href="#reserve" onClick={close} className="inline-flex items-center gap-3 border border-brass bg-brass px-[18px] py-[14px] text-[10px] uppercase tracking-[0.13em] text-charcoal transition-colors hover:bg-[#d0b47f]">
                            Reserve this chamber <ArrowRight size={15} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export const Chambers = () => {
    const [view, setView] = useState("All views");
    const [tier, setTier] = useState("All tiers");
    const [selected, setSelected] = useState<Room | null>(null);

    const filtered = useMemo(
        () =>
            rooms.filter(
                (r) =>
                    (view === "All views" || r.view === view) &&
                    (tier === "All tiers" || r.tier === tier),
            ),
        [view, tier],
    );

    return (
        <section id="chambers" className="bg-ivory px-[8vw] py-[130px] text-charcoal max-[700px]:px-[6vw] max-[700px]:py-[85px]">
            <div className="mb-10 flex items-end justify-between gap-[50px] max-[700px]:block">
                <div>
                    <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">Stay awhile</p>
                    <h2 className="font-serif text-[clamp(48px,7vw,92px)] leading-[0.9] tracking-[-0.045em]">The chambers</h2>
                </div>
                <p className="max-w-[330px] leading-[1.7] text-[#665f55] max-[700px]:mt-[22px]">
                    Each room is a study in restraint — generous materials, considered
                    light, and a view that does the talking.
                </p>
            </div>
            <div className="flex gap-5 border-t border-[rgba(23,24,23,0.2)] py-[18px] pb-[35px] max-[700px]:mt-[35px]" aria-label="Filter chambers">
                <label className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.15em]">
                    View{" "}
                    <select className="border-0 border-b border-[rgba(23,24,23,0.3)] bg-transparent px-0 py-[5px] pr-[35px] text-inherit" value={view} onChange={(e) => setView(e.target.value)}>
                        <option>All views</option>
                        <option>Cloudline</option>
                        <option>Starfield</option>
                        <option>Garden</option>
                    </select>
                </label>
                <label className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.15em]">
                    Tier{" "}
                    <select className="border-0 border-b border-[rgba(23,24,23,0.3)] bg-transparent px-0 py-[5px] pr-[35px] text-inherit" value={tier} onChange={(e) => setTier(e.target.value)}>
                        <option>All tiers</option>
                        <option>Signature</option>
                        <option>Grand</option>
                    </select>
                </label>
            </div>
            <div className="grid grid-cols-2 gap-x-[26px] gap-y-[65px] max-[700px]:grid-cols-1 max-[700px]:gap-y-[45px]">
                {filtered.map((room) => (
                    <article key={room.id}>
                        <button
                            onClick={() => setSelected(room)}
                            className="group relative block w-full overflow-hidden bg-[#d6d0c4] p-0"
                            aria-label={`View details for ${room.name}`}
                        >
                            <Image
                                src="/nimbus-chamber.png"
                                alt=""
                                width={720}
                                height={480}
                                className="block aspect-[1.5] h-auto w-full object-cover saturate-[0.7]"
                            />
                            <span className="absolute bottom-5 left-5 bg-ivory px-3 py-[9px] text-[9px] uppercase tracking-[0.14em] text-charcoal opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">View chamber</span>
                        </button>
                        <div className="flex justify-between pt-[18px]">
                            <div>
                                <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">
                                    {room.tier} · {room.size}
                                </p>
                                <h3 className="font-serif text-[30px] font-normal max-[700px]:text-[27px]">{room.name}</h3>
                                <p className="mt-[7px] text-[12px] text-[#746d63]">{room.view} view</p>
                            </div>
                            <strong className="font-serif text-[21px] font-normal">
                                {room.price}
                                <small className="ml-1 font-sans text-[10px] text-[#746d63]">/ night</small>
                            </strong>
                        </div>
                    </article>
                ))}
            </div>
            {filtered.length === 0 && (
                <p className="py-[50px] text-[#746d63]">
                    No chambers match those filters. Try another view.
                </p>
            )}
            {selected && <RoomModal room={selected} close={() => setSelected(null)} />}
            <div className="mt-[70px] text-center">
                <button className="inline-flex items-center gap-3 border border-[rgba(23,24,23,0.35)] bg-transparent px-[18px] py-[14px] text-[10px] uppercase tracking-[0.13em] text-charcoal transition-colors hover:border-brass hover:text-brass">
                    Begin a reservation <ArrowRight size={15} />
                </button>
            </div>
        </section>
    );
};
