"use client"

import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import React, { useState } from 'react'
import { Wordmark } from './Wordmark';

// type HeaderProps = { onReserve: () => void }

export const Header = () => {
    const [open, setOpen] = useState(false);
    const links = [
        ["Approach", "approach"],
        ["Chambers", "chambers"],
        ["Grounds", "grounds"],
        ["Gather", "gather"],
        ["Contact", "contact"],
    ];
    return (
        <header className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-[5vw] py-7 text-ivory max-[700px]:px-[6vw] max-[700px]:py-5.5">
            <Wordmark />
            <nav className={`flex items-center gap-7.5 text-[10px] uppercase tracking-[0.16em] max-[700px]:hidden ${open ? "max-[700px]:absolute max-[700px]:left-0 max-[700px]:right-0 max-[700px]:top-16.25 max-[700px]:flex max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-6 max-[700px]:bg-charcoal max-[700px]:px-[6vw] max-[700px]:py-6.25" : ""}`}>
                {links.map(([label, id]) => (
                    <a className="transition-colors hover:text-brass" key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                        {label}
                    </a>
                ))}
                <a
                    className="nav-reserve flex gap-2"
                    href="#reserve" onClick={() => setOpen(false)}>Reserve <ArrowUpRight size={14} /></a>

            </nav>
            <button
                className="hidden border-0 bg-transparent text-ivory max-[700px]:block"
                aria-label="Toggle navigation"
                onClick={() => setOpen(!open)}
            >
                {open ? <X /> : <Menu />}
            </button>
        </header>
    );
}
