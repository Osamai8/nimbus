export type Room = {
    id: string;
    name: string;
    view: string;
    tier: string;
    size: string;
    price: string;
    copy: string;
    amenities: string[];
};

export const rooms: Room[] = [
    {
        id: "aerie",
        name: "The Aerie",
        view: "Cloudline",
        tier: "Signature",
        size: "48 m²",
        price: "$840",
        copy: "A quiet perch above the weather, wrapped in linen, walnut, and morning light.",
        amenities: [
            "Panoramic cloudline",
            "Deep soaking bath",
            "Breakfast in the room",
        ],
    },
    {
        id: "observatory",
        name: "The Observatory",
        view: "Starfield",
        tier: "Grand",
        size: "72 m²",
        price: "$1,260",
        copy: "A vaulted chamber with a rotating ceiling window and a private reading alcove.",
        amenities: ["Private telescope", "Fireplace", "Night tea service"],
    },
    {
        id: "garden",
        name: "The Cloud Garden",
        view: "Garden",
        tier: "Signature",
        size: "56 m²",
        price: "$980",
        copy: "A sunken garden room where moss, stone, and sky meet at the window.",
        amenities: ["Private terrace", "Japanese tea set", "Garden access"],
    },
    {
        id: "tower",
        name: "The North Tower",
        view: "Cloudline",
        tier: "Grand",
        size: "86 m²",
        price: "$1,480",
        copy: "The castle’s highest room, with two horizons and the hush of altitude.",
        amenities: ["Two-room suite", "Horizon bath", "Butler pantry"],
    },
];