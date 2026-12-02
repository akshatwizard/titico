import { NextRequest, NextResponse } from "next/server";

export const MIN_SUBMIT_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

const hits = new Map<string, number[]>();

export function clientIp(req: NextRequest): string {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
    return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export function silentOk(): NextResponse {
    return NextResponse.json({ success: true });
}

export function shouldDrop(body: Record<string, unknown>, ip: string): boolean {
    const honeypot = body.website;
    if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
    if (honeypot != null && typeof honeypot !== "string" && String(honeypot).trim() !== "") return true;

    const started = typeof body.form_started === "number"
        ? body.form_started
        : Number(body.form_started);
    if (!Number.isFinite(started) || started > Date.now() + 5000) return true;
    if (Date.now() - started < MIN_SUBMIT_MS) return true;

    const message = typeof body.message === "string" ? body.message : "";
    if (isUrlHeavy(message) || isGibberish(message)) return true;

    if (isRateLimited(ip)) return true;

    return false;
}

function isUrlHeavy(text: string): boolean {
    const links = text.match(/https?:\/\/[^\s]+/gi) || [];
    if (links.length >= 2) return true;
    if (links.length === 1) {
        const rest = text.replace(/https?:\/\/[^\s]+/gi, "").trim();
        if (rest.length < 40) return true;
    }
    const domains = text.match(/\b(?:www\.)?[a-z0-9-]+\.(?:com|net|org|io|xyz|info|ru|cn|top|click|shop|link|biz)\b/gi) || [];
    if (domains.length >= 3) return true;
    return false;
}

function isGibberish(text: string): boolean {
    const letters = text.replace(/[^a-zA-Z]/g, "");
    if (letters.length >= 16) {
        const vowels = (letters.match(/[aeiouAEIOU]/g) || []).length;
        if (vowels / letters.length < 0.12) return true;
        if (/(.)\1{5,}/.test(letters)) return true;
    }
    const words = text.trim().split(/\s+/).filter(Boolean);
    if (words.length >= 3) {
        const smashed = words.filter((w) => {
            if (!/^[a-z]{8,}$/i.test(w)) return false;
            const v = (w.match(/[aeiou]/gi) || []).length;
            return v / w.length < 0.15;
        });
        if (smashed.length >= 3) return true;
    }
    return false;
}

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length >= RATE_MAX) {
        hits.set(ip, recent);
        return true;
    }
    recent.push(now);
    hits.set(ip, recent);
    return false;
}
