"use client";

import Link from "next/link";
import { useState } from "react";
import ContactUs from "./contact_us";

const primaryClass =
    "font-mono text-[11px] font-semibold tracking-wide uppercase px-6 py-3.5 bg-dark text-cream rounded hover:bg-[#2e2b26] transition-colors duration-200";
const secondaryClass =
    "font-mono text-[11px] font-semibold tracking-wide uppercase px-6 py-3.5 border border-dark text-dark rounded hover:bg-dark hover:text-cream transition-all duration-200";

type Props = {
    secondaryLabel: string;
    secondaryMessage: string;
};

export default function PageCtaButtons({ secondaryLabel, secondaryMessage }: Props) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="flex items-center gap-3 shrink-0">
                <Link href="/collections" className={primaryClass}>
                    View Collections
                </Link>
                <button type="button" onClick={() => setOpen(true)} className={secondaryClass}>
                    {secondaryLabel}
                </button>
            </div>
            <ContactUs
                open={open}
                onClose={() => setOpen(false)}
                defaultMessage={secondaryMessage}
            />
        </>
    );
}
