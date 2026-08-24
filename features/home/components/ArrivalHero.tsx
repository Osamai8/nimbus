"use client";

import {
    castleImage,
    cloudLayerImage,
    mountainLayerImage,
} from "@/assets/images";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export function ArrivalHero() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        if (
            !section ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
            return;

        let frame = 0;
        const updateProgress = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const sectionTop = section.getBoundingClientRect().top + window.scrollY;
                const travel = Math.max(1, window.innerHeight * 0.9);
                const progress = Math.min(
                    1,
                    Math.max(0, (window.scrollY - sectionTop) / travel),
                );
                setScrollProgress(progress);
            });
        };

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    return (
        <section
            id="arrival"
            ref={sectionRef}
            className="arrival"
            aria-labelledby="arrival-title"
            style={{ "--arrival-progress": scrollProgress } as CSSProperties}
        >
            <div className="arrival__scene" aria-hidden="true">
                <div className="arrival__sky" />
                <div
                    className="arrival__mountains"
                    style={{ backgroundImage: `url(${mountainLayerImage})` }}
                />
                <div
                    className="arrival__clouds"
                    style={
                        {
                            "--cloud-layer-image": `url(${cloudLayerImage})`,
                        } as CSSProperties
                    }
                />
                <div
                    className="arrival__castle"
                    style={{ backgroundImage: `url(${castleImage})` }}
                />
                <div className="arrival__veil" />
                <div className="arrival__grain" />
            </div>
            <div className="arrival__topline">
                <span>41° 24′ N / 2° 10′ E</span>
                <span>Elevation 2,840 m</span>
            </div>
            <div className="arrival__content">
                <p className="eyebrow eyebrow--light">The house of quiet wonder</p>
                <h1 id="arrival-title">
                    A longer way
                    <br />
                    <em>to arrive.</em>
                </h1>
                <p className="arrival__lede">
                    Nimbus is a floating castle retreat suspended above the cloud line.
                    Come for the view. Stay for the hush.
                </p>
                <a className="button button--brass" href="#approach">
                    Begin the approach <ArrowDownRight size={16} />
                </a>
            </div>
            <div className="arrival__footer">
                <span className="arrival__folio">N / 01</span>
                <a className="scroll-cue" href="#approach">
                    <span>Scroll to enter</span>
                    <span className="scroll-cue__line" />
                </a>
                <span className="arrival__season">
                    Open year-round · By reservation
                </span>
            </div>
        </section>
    );
}
