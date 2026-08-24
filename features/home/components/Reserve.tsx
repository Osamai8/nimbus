"use client"

import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { rooms } from "../assets/rooms";


export const Reserve = ({ initialRoom }: { initialRoom?: string }) => {
    const [step, setStep] = useState(1);
    const [room, setRoom] = useState(initialRoom || "The Aerie");
    const [form, setForm] = useState({
        arrival: "",
        departure: "",
        name: "",
        email: "",
    });
    const [error, setError] = useState("");

    const next = () => {
        if (step === 1 && (!form.arrival || !form.departure))
            return setError("Please select your arrival and departure dates.");
        if (step === 3 && (!form.name || !form.email))
            return setError("Please share your name and email.");

        setError("");
        setStep(step + 1);
    };

    return (
        <section id="reserve" className="grid grid-cols-[0.8fr_1.2fr] gap-[10vw] bg-walnut px-[8vw] py-[130px] max-[700px]:block max-[700px]:px-[6vw] max-[700px]:py-[85px]">
            <div className="max-[700px]:mb-[45px]">
                <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">Make it real</p>
                <h2 className="font-serif text-[clamp(48px,7vw,92px)] leading-[0.9] tracking-[-0.045em]">
                    Reserve
                    <br />
                    <em className="italic text-[#cfc7b7]">your quiet.</em>
                </h2>
                <p className="mt-7 max-w-[360px] leading-[1.7] text-[#bdb8ad]">
                    Tell us when you would like to arrive. We will take care of the rest.
                </p>
            </div>
            <div className="min-h-[430px] bg-[#33271f] p-[38px] max-[700px]:px-[18px] max-[700px]:py-[23px]">
                <div className="mb-[45px] flex justify-between border-b border-[rgba(238,232,220,0.18)] pb-[25px]">
                    {['Dates', 'Chamber', 'Details', 'Confirmed'].map((label, i) => (
                        <span className={`flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] max-[700px]:text-[0px] ${step >= i + 1 ? "text-ivory" : "text-[#8f8175]"}`} key={label}>
                            <b className={`grid h-[22px] w-[22px] place-items-center rounded-full border font-normal max-[700px]:text-[10px] ${step >= i + 1 ? "border-brass text-brass" : "border-[#6c5d51]"}`}>{i + 1}</b>
                            {label}
                        </span>
                    ))}
                </div>

                {step === 1 && (
                    <div>
                        <h3 className="mb-[30px] font-serif text-[33px] font-normal">When will you arrive?</h3>
                        <div className="grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1">
                            <label className="flex flex-col gap-2.5 text-[9px] uppercase tracking-[0.15em] text-[#b8aa9d]">
                                Arrival
                                <input className="w-full border-0 border-b border-[#6c5d51] bg-transparent py-3 text-ivory [color-scheme:dark]"
                                    type="date"
                                    value={form.arrival}
                                    onChange={(e) => setForm({ ...form, arrival: e.target.value })}
                                />
                            </label>
                            <label className="flex flex-col gap-2.5 text-[9px] uppercase tracking-[0.15em] text-[#b8aa9d]">
                                Departure
                                <input className="w-full border-0 border-b border-[#6c5d51] bg-transparent py-3 text-ivory [color-scheme:dark]"
                                    type="date"
                                    value={form.departure}
                                    onChange={(e) =>
                                        setForm({ ...form, departure: e.target.value })
                                    }
                                />
                            </label>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h3 className="mb-[30px] font-serif text-[33px] font-normal">Choose your chamber</h3>
                        <select
                            className="w-full border-0 border-b border-[#6c5d51] bg-transparent py-[13px] text-[15px] text-ivory [color-scheme:dark]"
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                        >
                            {rooms.map((r) => (
                                <option key={r.id}>{r.name}</option>
                            ))}
                        </select>
                        <p className="mt-[25px] text-[12px] leading-[1.6] text-[#a69687]">
                            Your selected dates are held for 15 minutes while you complete
                            your reservation.
                        </p>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 className="mb-[30px] font-serif text-[33px] font-normal">Who is arriving?</h3>
                        <div className="grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1">
                            <label className="flex flex-col gap-2.5 text-[9px] uppercase tracking-[0.15em] text-[#b8aa9d]">
                                Full name
                                <input className="w-full border-0 border-b border-[#6c5d51] bg-transparent py-3 text-ivory [color-scheme:dark]"
                                    placeholder="Your name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                            </label>
                            <label className="flex flex-col gap-2.5 text-[9px] uppercase tracking-[0.15em] text-[#b8aa9d]">
                                Email address
                                <input className="w-full border-0 border-b border-[#6c5d51] bg-transparent py-3 text-ivory [color-scheme:dark]"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                />
                            </label>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="py-[15px] pb-10 text-center">
                        <Check className="mx-auto mb-[25px] text-brass" size={30} />
                        <p className="mb-[17px] text-[10px] uppercase tracking-[0.2em] text-brass">Reservation request received</p>
                        <h3 className="font-serif text-[38px] font-normal">We will see you above the clouds.</h3>
                        <p className="mt-[15px] leading-[1.6] text-[#b8aa9d]">
                            We have sent the details for {room} to {form.email}.
                        </p>
                    </div>
                )}

                {error && (
                    <p className="mt-[22px] text-[12px] text-[#d6a18d]" role="alert">
                        {error}
                    </p>
                )}

                {step < 4 && (
                    <div className="mt-[55px] flex justify-end gap-[15px] max-[700px]:mt-[38px]">
                        {step > 1 && (
                            <button className="flex items-center gap-[5px] border-0 bg-transparent text-[10px] uppercase tracking-[0.15em] text-[#c6b8a7]" onClick={() => setStep(step - 1)}>
                                <ChevronLeft size={15} /> Back
                            </button>
                        )}
                        <button className="inline-flex items-center gap-3 border border-brass bg-brass px-[18px] py-[14px] text-[10px] uppercase tracking-[0.13em] text-charcoal transition-colors hover:bg-[#d0b47f]" onClick={next}>
                            {step === 3 ? "Request reservation" : "Continue"}{" "}
                            <ChevronRight size={15} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};
