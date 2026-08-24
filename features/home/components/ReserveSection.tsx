"use client";

import { ArrowUpRight, Check, ChevronRight, DoorOpen } from "lucide-react";
import { useState } from "react";
import { rooms } from "./ChambersSection";
import { SectionMarker } from "@/components/SectionMarker";

type Booking = {
    arrival: string;
    departure: string;
    room: string;
    name: string;
    email: string;
    guests: string;
};
const initialBooking: Booking = {
    arrival: "",
    departure: "",
    room: "The Walnut Chamber",
    name: "",
    email: "",
    guests: "2",
};

export function ReserveSection() {
    const [step, setStep] = useState(1);
    const [booking, setBooking] = useState<Booking>(initialBooking);
    const [error, setError] = useState("");
    const today = new Date().toISOString().split("T")[0];

    const update = (field: keyof Booking, value: string) =>
        setBooking((current) => ({ ...current, [field]: value }));
    const next = () => {
        setError("");
        if (step === 1 && (!booking.arrival || !booking.departure)) {
            setError("Choose both an arrival and a departure date to continue.");
            return;
        }
        if (step === 1 && booking.departure <= booking.arrival) {
            setError("Departure should be after arrival.");
            return;
        }
        if (step === 3 && (!booking.name || !booking.email)) {
            setError(
                "Add your name and email so the house can prepare your arrival.",
            );
            return;
        }
        setStep((current) => Math.min(4, current + 1));
    };

    return (
        <section id="reserve" className="reserve" aria-labelledby="reserve-title">
            <div className="content-shell reserve__shell">
                <SectionMarker number="06" label="Reserve" light />
                <div className="reserve__heading">
                    <p className="eyebrow eyebrow--light">A room above the weather</p>
                    <h2 id="reserve-title">
                        Make a little
                        <br />
                        <em>space for wonder.</em>
                    </h2>
                </div>
                <div className="booking-shell">
                    <div className="booking-aside">
                        <span className="booking-aside__mark">
                            <DoorOpen size={20} />
                        </span>
                        <p>
                            Three decisions.
                            <br />
                            One unforgettable stay.
                        </p>
                        <small>
                            For stays longer than seven nights, speak directly with the house
                            team.
                        </small>
                    </div>
                    <div className="booking-panel">
                        <div className="stepper" aria-label="Reservation progress">
                            {["Dates", "Chamber", "Details", "Done"].map((label, index) => {
                                const itemStep = index + 1;
                                return (
                                    <div
                                        className={step >= itemStep ? "step is-active" : "step"}
                                        key={label}
                                    >
                                        <span>
                                            {step > itemStep ? <Check size={13} /> : `0${itemStep}`}
                                        </span>
                                        <small>{label}</small>
                                    </div>
                                );
                            })}
                        </div>
                        {step === 1 && (
                            <div className="booking-step">
                                <p className="eyebrow">01 / Dates</p>
                                <h3>
                                    When will you
                                    <br />
                                    <em>come up?</em>
                                </h3>
                                <div className="form-row">
                                    <label>
                                        Arrival
                                        <input
                                            type="date"
                                            min={today}
                                            value={booking.arrival}
                                            onChange={(event) =>
                                                update("arrival", event.target.value)
                                            }
                                        />
                                    </label>
                                    <label>
                                        Departure
                                        <input
                                            type="date"
                                            min={booking.arrival || today}
                                            value={booking.departure}
                                            onChange={(event) =>
                                                update("departure", event.target.value)
                                            }
                                        />
                                    </label>
                                </div>
                                <label>
                                    Guests
                                    <select
                                        value={booking.guests}
                                        onChange={(event) => update("guests", event.target.value)}
                                    >
                                        <option value="1">1 guest</option>
                                        <option value="2">2 guests</option>
                                        <option value="3">3 guests</option>
                                    </select>
                                </label>
                            </div>
                        )}
                        {step === 2 && (
                            <div className="booking-step">
                                <p className="eyebrow">02 / Chamber</p>
                                <h3>
                                    Choose your
                                    <br />
                                    <em>window.</em>
                                </h3>
                                <div className="room-choice-list">
                                    {rooms.map((room) => (
                                        <label
                                            key={room.id}
                                            className={
                                                booking.room === room.name
                                                    ? "room-choice is-selected"
                                                    : "room-choice"
                                            }
                                        >
                                            <input
                                                type="radio"
                                                name="room"
                                                value={room.name}
                                                checked={booking.room === room.name}
                                                onChange={(event) => update("room", event.target.value)}
                                            />
                                            <span>
                                                <strong>{room.name}</strong>
                                                <small>
                                                    {room.view} view · {room.dimensions}
                                                </small>
                                            </span>
                                            <b>{room.price.replace("From ", "")}</b>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}
                        {step === 3 && (
                            <div className="booking-step">
                                <p className="eyebrow">03 / Details</p>
                                <h3>
                                    Let the house
                                    <br />
                                    <em>know your name.</em>
                                </h3>
                                <div className="form-row">
                                    <label>
                                        Name
                                        <input
                                            required
                                            value={booking.name}
                                            onChange={(event) => update("name", event.target.value)}
                                            placeholder="Your name"
                                        />
                                    </label>
                                    <label>
                                        Email
                                        <input
                                            required
                                            type="email"
                                            value={booking.email}
                                            onChange={(event) => update("email", event.target.value)}
                                            placeholder="you@example.com"
                                        />
                                    </label>
                                </div>
                                <p className="privacy-note">
                                    We use these details only to prepare your reservation. This is
                                    a demonstration flow—no payment is taken.
                                </p>
                            </div>
                        )}
                        {step === 4 && (
                            <div className="booking-step booking-step--confirmation">
                                <span className="confirmation-mark">
                                    <Check size={24} />
                                </span>
                                <p className="eyebrow">Reservation request received</p>
                                <h3>
                                    We will see you
                                    <br />
                                    <em>above the clouds.</em>
                                </h3>
                                <p>
                                    {booking.arrival} — {booking.departure}
                                    <br />
                                    {booking.room} · {booking.guests} guests
                                </p>
                                <span className="confirmation-note">
                                    A confirmation has been prepared for{" "}
                                    {booking.email || "your inbox"}.
                                </span>
                            </div>
                        )}
                        {error && (
                            <p className="form-error" role="alert">
                                {error}
                            </p>
                        )}
                        {step < 4 && (
                            <div className="booking-actions">
                                {step > 1 && (
                                    <button
                                        className="text-button"
                                        type="button"
                                        onClick={() => {
                                            setError("");
                                            setStep((current) => current - 1);
                                        }}
                                    >
                                        <ChevronRight size={15} className="rotate-180" /> Back
                                    </button>
                                )}
                                <button
                                    className="button button--brass"
                                    type="button"
                                    onClick={next}
                                >
                                    {step === 3 ? "Request reservation" : "Continue"}{" "}
                                    <ArrowUpRight size={15} />
                                </button>
                            </div>
                        )}
                        {step === 4 && (
                            <div className="booking-actions">
                                <a className="text-button" href="#arrival">
                                    Return to arrival <ArrowUpRight size={15} />
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
