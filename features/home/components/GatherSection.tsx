"use client";

import { Check, Send } from "lucide-react";
import { useState } from "react";
import { gatheringHall } from "@/assets/images";
import { SectionMarker } from "@/components/SectionMarker";

export function GatherSection() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <section id="gather" className="gather" aria-labelledby="gather-title">
            <div className="content-shell">
                <SectionMarker number="05" label="Gather" />
                <div className="gather__story">
                    <div className="gather__image">
                        <img
                            src={gatheringHall}
                            alt="Nimbus vaulted hall prepared for an intimate candlelit dinner"
                        />
                        <span>One long table. No hurry.</span>
                    </div>
                    <div className="gather__copy">
                        <p className="eyebrow">For the days worth making room for</p>
                        <h2 id="gather-title">
                            Bring the right
                            <br />
                            <em>people.</em>
                        </h2>
                        <p>
                            Some occasions deserve a setting that changes the shape of the
                            conversation. Nimbus hosts a handful of gatherings each season,
                            from small ceremonies to private dinners in the Great Hall.
                        </p>
                        <div className="gather__list">
                            <div>
                                <span>01</span>
                                <strong>Weddings & ceremonies</strong>
                                <small>
                                    A full-house celebration with the weather below you.
                                </small>
                            </div>
                            <div>
                                <span>02</span>
                                <strong>Company retreats</strong>
                                <small>
                                    Time away for thinking, making, and coming back clearer.
                                </small>
                            </div>
                            <div>
                                <span>03</span>
                                <strong>Private dinners</strong>
                                <small>
                                    One table, a considered menu, and the night ahead.
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inquiry">
                    <div>
                        <p className="eyebrow">Start a conversation</p>
                        <h3>
                            Tell us what
                            <br />
                            <em>you are gathering.</em>
                        </h3>
                        <p className="inquiry__note">
                            We answer personally, within two working days.
                        </p>
                    </div>
                    {submitted ? (
                        <div className="form-success">
                            <Check size={18} />
                            <p>Thank you. The house team will be in touch shortly.</p>
                        </div>
                    ) : (
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                setSubmitted(true);
                            }}
                        >
                            <div className="form-row">
                                <label>
                                    Name
                                    <input required name="name" placeholder="Your name" />
                                </label>
                                <label>
                                    Email
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                    />
                                </label>
                            </div>
                            <label>
                                What should the house prepare?
                                <textarea
                                    required
                                    name="message"
                                    rows={3}
                                    placeholder="A wedding, a retreat, a long dinner…"
                                />
                            </label>
                            <button className="button button--dark" type="submit">
                                Send inquiry <Send size={15} />
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
