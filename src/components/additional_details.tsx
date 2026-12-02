import Image from "next/image";
import Section from "./ui/section";
import Wrapper from "./ui/wrapper";
import { steps } from "../constant/additional_details";

const stats = [
    { num: "120", suffix: "+", label: "Looms running" },
    { num: "48", suffix: "h", label: "Order to dispatch" },
    { num: "0.5", suffix: "ΔE", label: "Colour accuracy" },
    { num: "100", suffix: "%", label: "4-Point inspected" },
];

export default function ManufacturingProcess() {

    return (
        <Section className="bg-cream">
            <Wrapper>
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-7 h-px bg-gold" />
                        <span className="font-mono text-[10px] font-bold tracking-[.16em] uppercase text-gold">How we work</span>
                        <div className="w-7 h-px bg-gold" />
                    </div>
                    <h2 className="font-play text-3xl lg:text-4xl font-medium text-dark">
                        From fibre to <em className="italic text-gold">finished fabric</em>
                    </h2>
                    <p className="text-sub text-sm max-w-sm mt-2 leading-relaxed">
                        Six precision stages — each inspected, every metre accountable.
                    </p>
                </div>

                {/* Grid */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/15 border border-gold/15 rounded-2xl overflow-hidden"
                >
                    {steps.map((step, idx) => {
                        return (
                            <div
                                key={idx}
                                tabIndex={0}
                                className="group relative flex flex-col gap-4 p-7 cursor-pointer overflow-hidden bg-dark outline-none transition-transform duration-700 ease-out hover:-translate-y-1 hover:z-10 hover:shadow-[0_16px_32px_rgba(0,0,0,0.35)] focus-visible:-translate-y-1 focus-visible:z-10 focus-visible:shadow-[0_16px_32px_rgba(0,0,0,0.35)] active:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none motion-reduce:focus-visible:translate-y-0 motion-reduce:active:translate-y-0"
                            >
                                <Image
                                    src={step.image}
                                    alt={step.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover opacity-35 transition-[transform,opacity] duration-700 ease-out group-hover:opacity-45 group-hover:scale-[1.08] group-focus-visible:opacity-45 group-focus-visible:scale-[1.08] group-active:opacity-45 group-active:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:opacity-35 motion-reduce:group-focus-visible:scale-100 motion-reduce:group-focus-visible:opacity-35 motion-reduce:group-active:scale-100 motion-reduce:group-active:opacity-35"
                                />
                                <div
                                    aria-hidden
                                    className="absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/50 to-black/35 transition-opacity duration-700 group-hover:opacity-80 group-focus-visible:opacity-80 group-active:opacity-80 motion-reduce:transition-none"
                                />

                                <div className="relative z-10 flex flex-col gap-4">
                                    {/* Top row */}
                                    <div className="flex items-start justify-between">
                                        <span className="font-mono text-[11px] font-bold tracking-wider text-gold">
                                            {step.num}
                                        </span>
                                        <span className="font-mono text-[9px] font-bold tracking-widest uppercase text-gold border border-gold/45 bg-black/35 px-2 py-1 rounded">
                                            {step.tag}
                                        </span>
                                    </div>

                                    {/* Name */}
                                    <span className="font-mono text-[13px] font-bold tracking-wide text-cream">
                                        {step.name}
                                    </span>

                                    {/* Divider */}
                                    <div className="h-px bg-gold/35" />

                                    {/* Body */}
                                    <p className="text-[.82rem] leading-relaxed text-cream/90">
                                        {step.body}
                                    </p>

                                    {/* Pills */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {step.pills.map((p, i) => (
                                            <span
                                                key={i}
                                                className="font-mono text-[8.5px] font-bold tracking-wider uppercase px-2 py-1 rounded border bg-black/35 text-gold border-gold/40"
                                            >
                                                {p}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Stats bar */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gold/15 border border-gold/15 rounded-xl overflow-hidden mt-4">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white py-6 lg:py-7 px-3 text-center">
                            <div className="font-play text-dark text-3xl md:text-4xl font-medium leading-none tracking-tight">
                                {s.num}<span className="font-play text-gold">{s.suffix}</span>
                            </div>
                            <div className="font-pop text-[12px] md:text-[13px] text-sub mt-2 leading-snug">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </Wrapper>
        </Section>
    );
}
