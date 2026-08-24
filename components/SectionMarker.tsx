export function SectionMarker({ number, label, light = false }: { number: string; label: string; light?: boolean }) {
    return (
        <div className={`section-marker ${light ? "section-marker--light" : ""}`}>
            <span className="section-marker__rule" />
            <span className="section-marker__number">{number}</span>
            <span className="section-marker__label">{label}</span>
        </div>
    );
}
