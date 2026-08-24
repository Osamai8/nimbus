"use client"

import { SectionMarker } from "@/components/SectionMarker";
import { ChevronRight, Compass } from "lucide-react";
import { useState } from "react";
import { groundsImage, terraceDiningImage, courtyardImage, libraryImage, lookoutTerraceImage, gatheringHall, chamberWalnut, chamberObservatory, bridgeImage, scriptoriumImage } from "@/assets/images";
import Image from "next/image";

type Ground = {
    id: string;
    name: string;
    category: string;
    description: string;
    detail: string;
    x: number;
    y: number;
    image: string
};

const grounds: Ground[] = [
    {
        id: "great-hall",
        name: "The Great Hall",
        category: "Gather",
        description:
            "The castle's grand gathering room, built for long tables, firelight, and evenings that stretch well past dinner.",
        detail: "Main level · South wing",
        x: 39,
        y: 51,
        image: gatheringHall
    },
    {
        id: "main-courtyard",
        name: "Main Courtyard",
        category: "Gather",
        description:
            "The open heart of the castle, surrounded by the principal chambers and towers.",
        detail: "Main level · Central court",
        x: 52,
        y: 42,
        image: courtyardImage
    },
    {
        id: "royal-library",
        name: "Royal Library",
        category: "Stay",
        description:
            "A quiet library tucked into the western upper wing, surrounded by stone and overlooking the valley.",
        detail: "Level 02 · West wing",
        x: 38,
        y: 25,
        image: libraryImage
    },
    // {
    //     id: "grand-council-chamber",
    //     name: "Grand Council Chamber",
    //     category: "Gather",
    //     description:
    //         "A formal chamber at the centre of the castle, framed by the great towers and inner court.",
    //     detail: "Level 02 · Central wing",
    //     x: 50,
    //     y: 32,
    //     image: groundsImage
    // },
    {
        id: "observatory-sweet",
        name: "The Observatory Suite",
        category: "Stay",
        description:
            "A private chamber at the northern edge of the castle, overlooking the mountain horizon.",
        detail: "Level 03 · North wing",
        x: 49,
        y: 17,
        image: chamberObservatory
    },
    {
        id: "walnut-chamber",
        name: "The Walnut Chamber",
        category: "Stay",
        description:
            "A secluded suite occupying the castle's eastern upper wing.",
        detail: "Level 03 · East wing",
        x: 57,
        y: 20,
        image: chamberWalnut
    },
    {
        id: "scriptorium",
        name: "The Scriptorium",
        category: "Work",
        description:
            "A narrow working chamber for writing, study, and the preservation of old records.",
        detail: "Level 03 · East tower",
        x: 57,
        y: 28.5,
        image: scriptoriumImage
    },
    {
        id: "lower-dining-terrace",
        name: "Lower Dining Terrace",
        category: "Gather",
        description:
            "An open terrace below the great hall, made for quieter meals and long views across the valley.",
        detail: "Lower level · South terrace",
        x: 49,
        y: 73,
        image: terraceDiningImage
    },
    {
        id: "stone-bridge",
        name: "Stone Bridge",
        category: "Wander",
        description:
            "The old stone crossing connecting the castle to the outer quarters beyond the ravine.",
        detail: "Outer grounds · East approach",
        x: 73,
        y: 64,
        image: bridgeImage
    },
    {
        id: "open-air-lookout",
        name: "Open-Air Lookout",
        category: "Look out",
        description:
            "A quiet terrace at the far end of the bridge, suspended above the valley and open to the sky.",
        detail: "Outer grounds · East terrace",
        x: 88,
        y: 81,
        image: lookoutTerraceImage
    },
];

export function GroundsSection() {
    const [activeId, setActiveId] = useState("great-hall");
    const activeGround = grounds.find((ground) => ground.id === activeId) ?? grounds[0];

    return (
        <section id="grounds" className="grounds" aria-labelledby="grounds-title">
            <div className="content-shell grounds__shell">
                <SectionMarker number="04" label="The Grounds" light />
                <div className="section-intro section-intro--split section-intro--light">
                    <div>
                        <p className="eyebrow eyebrow--light">A castle in chapters</p>
                        <h2 id="grounds-title">
                            Find your
                            <br />
                            <em>orientation.</em>
                        </h2>
                    </div>
                    <p>
                        There is more to Nimbus than a room. Follow the brass lines
                        through the house to find a garden above the weather, a hall made
                        for gathering, and places where the view does the talking.
                    </p>
                </div>
                <div className="grounds-map-wrap">
                    <div
                        className="grounds-map"
                        aria-label="Illustrated map of Nimbus castle grounds"
                    >
                        <Image
                            src={groundsImage}
                            alt="Illustrated map of Nimbus castle grounds"
                            fill
                            priority
                            sizes="(max-width: 900px) 100vw, 65vw"
                            className="grounds-map__image"
                        />
                        {grounds.map((ground) => (
                            <button
                                key={ground.id}
                                type="button"
                                className={`map-point ${activeId === ground.id ? "is-active" : ""}`}
                                style={{
                                    left: `${ground.x}%`,
                                    top: `${ground.y}%`,
                                }}
                                aria-label={`Explore ${ground.name}`}
                                onClick={() => setActiveId(ground.id)}
                            >
                                <span className="map-point__pulse" />
                                <span className="map-point__dot" />
                            </button>
                        ))}
                        <div className="map-compass">
                            <Compass size={22} />
                            <span>N</span>
                        </div>
                    </div>
                    <div
                        className="grounds-list"
                        role="listbox"
                        aria-label="Explore Nimbus locations"
                    >
                        {grounds.map((ground) => (
                            <button
                                key={ground.id}
                                type="button"
                                className={
                                    activeId === ground.id
                                        ? "ground-item is-active"
                                        : "ground-item"
                                }
                                onClick={() => setActiveId(ground.id)}
                                onMouseEnter={() => setActiveId(ground.id)}
                                aria-selected={activeId === ground.id}
                            >
                                <span className="ground-item__num">
                                    0{grounds.indexOf(ground) + 1}
                                </span>
                                <span>
                                    <strong>{ground.name}</strong>
                                    <small>{ground.category}</small>
                                </span>
                                <ChevronRight size={16} />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="ground-detail">
                    <div className="flex flex-col">
                        <p className="eyebrow eyebrow--light">{activeGround.detail}</p>
                        <h3>{activeGround.name}</h3>
                        <p className="mt-5 max-w-82.5 text-[15px] leading-[1.7] text-[rgba(241,238,229,0.62)]">
                            {activeGround.description}
                        </p>
                    </div>
                    <div className="ground-detail__image">
                        <Image
                            src={activeGround.image}
                            alt={activeGround.name}
                            fill
                            sizes="(max-width: 700px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
