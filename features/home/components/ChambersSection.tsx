"use client"

import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { chamberObservatory, chamberWalnut } from "@/assets/images";
import { SectionMarker } from "@/components/SectionMarker";

export type Room = {
    id: string;
    name: string;
    number: string;
    view: "Cloudline" | "Mountain" | "Garden";
    tier: "Chamber" | "Suite" | "Observatory";
    size: "Intimate" | "Expansive";
    dimensions: string;
    price: string;
    description: string;
    amenities: string[];
    image: string;
    note: string;
};

export const rooms: Room[] = [
    {
        id: "walnut-chamber",
        name: "The Walnut Chamber",
        number: "01",
        view: "Cloudline",
        tier: "Chamber",
        size: "Intimate",
        dimensions: "42 m² · 1–2 guests",
        price: "From €680 / night",
        description: "A quiet room of walnut, linen, and amber light, with the clouds moving just beyond the arched glass.",
        amenities: ["King bed", "Soaking bath", "Cloudline view", "In-room tea service"],
        image: chamberWalnut,
        note: "For slow mornings",
    },
    {
        id: "observatory-suite",
        name: "The Observatory Suite",
        number: "02",
        view: "Cloudline",
        tier: "Observatory",
        size: "Expansive",
        dimensions: "86 m² · 1–3 guests",
        price: "From €1,240 / night",
        description: "A circular stone suite with its own telescope, a low library, and a private horizon that changes by the hour.",
        amenities: ["King bed", "Private telescope", "Library alcove", "Champagne service"],
        image: chamberObservatory,
        note: "For the horizon-minded",
    },
    {
        id: "moss-gallery",
        name: "The Moss Gallery",
        number: "03",
        view: "Garden",
        tier: "Suite",
        size: "Expansive",
        dimensions: "71 m² · 1–3 guests",
        price: "From €980 / night",
        description: "A generous garden-facing suite where softened green light meets hand-finished plaster and a reading chaise.",
        amenities: ["King bed", "Garden terrace", "Fireplace", "Breakfast for two"],
        image: chamberObservatory,
        note: "For a softer light",
    },
    {
        id: "north-tower",
        name: "The North Tower",
        number: "04",
        view: "Mountain",
        tier: "Suite",
        size: "Expansive",
        dimensions: "64 m² · 1–2 guests",
        price: "From €920 / night",
        description: "A private tower room framed by distant peaks, with a writing desk placed exactly where the morning lands.",
        amenities: ["Queen bed", "Writing desk", "Mountain view", "Private arrival"],
        image: chamberObservatory,
        note: "For a clear mind",
    },
];

function RoomCard({ room, onOpen }: { room: Room; onOpen: (room: Room) => void }) {
    return (
        <article className="room-card">
            <button className="room-card__image" type="button" onClick={() => onOpen(room)} aria-label={`View details for ${room.name}`}>
                <img src={room.image} alt="" />
                <span className="room-card__veil" />
                <span className="room-card__number">{room.number}</span>
                <span className="room-card__open">Open the key <ArrowUpRight size={15} /></span>
            </button>
            <div className="room-card__body">
                <div><span className="card-kicker">{room.note}</span><h3>{room.name}</h3></div>
                <div className="room-card__meta"><span>{room.dimensions}</span><span>{room.price}</span></div>
            </div>
        </article>
    );
}

function RoomModal({ room, onClose }: { room: Room; onClose: () => void }) {
    useEffect(() => {
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKey);
        };
    }, [onClose]);

    return (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
            <div className="room-modal" role="dialog" aria-modal="true" aria-labelledby="room-modal-title">
                <button className="modal-close" type="button" onClick={onClose} aria-label="Close chamber details"><X size={19} /></button>
                <div className="room-modal__image"><img src={room.image} alt="" /></div>
                <div className="room-modal__content">
                    <p className="eyebrow">Chamber {room.number} · {room.view} view</p>
                    <h2 id="room-modal-title">{room.name}</h2>
                    <p>{room.description}</p>
                    <div className="modal-rule" />
                    <div className="amenity-list">{room.amenities.map((amenity) => <span key={amenity}><Check size={14} />{amenity}</span>)}</div>
                    <div className="room-modal__foot"><strong>{room.price}</strong><a className="button button--dark" href="#reserve" onClick={onClose}>Reserve this chamber <ArrowUpRight size={15} /></a></div>
                </div>
            </div>
        </div>
    );
}

export function ChambersSection() {
    const [view, setView] = useState("All views");
    const [tier, setTier] = useState("All tiers");
    const [size, setSize] = useState("All sizes");
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const filteredRooms = useMemo(() => rooms.filter((room) => (view === "All views" || room.view === view) && (tier === "All tiers" || room.tier === tier) && (size === "All sizes" || room.size === size)), [view, tier, size]);

    return (
        <section id="chambers" className="chambers" aria-labelledby="chambers-title">
            <div className="content-shell">
                <SectionMarker number="03" label="Chambers" />
                <div className="section-intro section-intro--split"><div><p className="eyebrow">Stay above it all</p><h2 id="chambers-title">Rooms for looking<br /><em>outward.</em></h2></div><p>Each chamber is different in angle, light, and silence. Choose the one that gives you the view you came for—and perhaps a little more time than you planned.</p></div>
                <div className="filter-bar" aria-label="Filter chambers">
                    <span className="filter-label">Open the key cabinet</span>
                    <label>Facing<select value={view} onChange={(event) => setView(event.target.value)}><option>All views</option><option>Cloudline</option><option>Mountain</option><option>Garden</option></select></label>
                    <label>Tier<select value={tier} onChange={(event) => setTier(event.target.value)}><option>All tiers</option><option>Chamber</option><option>Suite</option><option>Observatory</option></select></label>
                    <label>Scale<select value={size} onChange={(event) => setSize(event.target.value)}><option>All sizes</option><option>Intimate</option><option>Expansive</option></select></label>
                    <span className="filter-count">{filteredRooms.length.toString().padStart(2, "0")} available</span>
                </div>
                <div className="room-grid">{filteredRooms.map((room) => <RoomCard key={room.id} room={room} onOpen={setSelectedRoom} />)}</div>
                {filteredRooms.length === 0 && <div className="empty-state">No chambers match that combination. <button type="button" onClick={() => { setView("All views"); setTier("All tiers"); setSize("All sizes"); }}>Clear filters</button></div>}
                <div className="section-cta"><span>The house team can guide you.</span><a href="#contact">Ask the concierge <ArrowUpRight size={15} /></a></div>
            </div>
            {selectedRoom && <RoomModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />}
        </section>
    );
}
