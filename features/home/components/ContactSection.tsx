"use client";

import { ArrowUpRight, Check, Send } from "lucide-react";
import { useState } from "react";
import { SectionMarker } from "@/components/SectionMarker";
import { Wordmark } from "@/app/_navigation/Wordmark";

export function ContactSection() {
    const [sent, setSent] = useState(false);

    return (
        <section id="contact" className="contact" aria-labelledby="contact-title">
            <div className="content-shell contact__shell">
                <SectionMarker number="07" label="Contact" />
                <div className="contact__grid">
                    <div>
                        <p className="eyebrow">The door is open</p>
                        <h2 id="contact-title">
                            Until the
                            <br />
                            <em>clouds clear.</em>
                        </h2>
                        <p className="contact__lede">
                            Questions about the approach, a particular chamber, or a gathering
                            worth planning? The house team is here.
                        </p>
                        <div className="contact__details">
                            <div>
                                <span>Reservations</span>
                                <a href="mailto:stay@nimbus-house.example">
                                    stay@nimbus-house.example
                                </a>
                            </div>
                            <div>
                                <span>House line</span>
                                <a href="tel:+390555018400">+39 055 501 8400</a>
                            </div>
                            <div>
                                <span>Correspondence</span>
                                <p>
                                    Via delle Nuvole 1<br />
                                    Above the weather
                                </p>
                            </div>
                        </div>
                    </div>
                    {sent ? (
                        <div className="contact-success">
                            <Check size={18} />
                            <p>Your note is with the house team.</p>
                            <a href="#arrival">
                                Return to arrival <ArrowUpRight size={15} />
                            </a>
                        </div>
                    ) : (
                        <form
                            className="contact-form"
                            onSubmit={(event) => {
                                event.preventDefault();
                                setSent(true);
                            }}
                        >
                            <p className="eyebrow">Leave a note for the house</p>
                            <label>
                                Name
                                <input required placeholder="Your name" />
                            </label>
                            <label>
                                Email
                                <input required type="email" placeholder="you@example.com" />
                            </label>
                            <label>
                                Message
                                <textarea required rows={4} placeholder="How may we help?" />
                            </label>
                            <button className="button button--dark" type="submit">
                                Send your note <Send size={15} />
                            </button>
                        </form>
                    )}
                </div>
                <footer className="site-footer">
                    <Wordmark />
                    <span>© 2026 Nimbus House</span>
                    <span>Made for the in-between</span>
                </footer>
            </div>
        </section>
    );
}
