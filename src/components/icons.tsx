import {
  Egg,
  Power,
  Leaf,
  Droplets,
  CircleDot,
  Volume2,
  type LucideIcon,
} from "lucide-react";

export const FEATURE_ICONS: Record<string, LucideIcon> = {
  eggs: Egg,
  power: Power,
  leaf: Leaf,
  droplet: Droplets,
  dial: CircleDot,
  volume: Volume2,
};

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
        <ellipse cx="16" cy="17" rx="11" ry="13" fill="currentColor" />
        <circle cx="16" cy="18" r="5" fill="#c9a84c" />
      </svg>
      <span className="text-xl font-700 tracking-[0.18em]">Yolkd</span>
    </span>
  );
}

// ---- Payment icons ----
export function VisaIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 40 26" aria-label="Visa">
      <rect width="40" height="26" rx="4" fill="#fff" stroke="#e5e2da" />
      <text x="20" y="17" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontStyle="italic" fontSize="11" fill="#1a1f71">VISA</text>
    </svg>
  );
}

export function MastercardIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 40 26" aria-label="Mastercard">
      <rect width="40" height="26" rx="4" fill="#fff" stroke="#e5e2da" />
      <circle cx="17" cy="13" r="7" fill="#eb001b" />
      <circle cx="24" cy="13" r="7" fill="#f79e1b" fillOpacity="0.85" />
    </svg>
  );
}

export function AmexIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 40 26" aria-label="American Express">
      <rect width="40" height="26" rx="4" fill="#1f72cd" />
      <text x="20" y="16" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="7" fill="#fff">AMEX</text>
    </svg>
  );
}

export function PaypalIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 40 26" aria-label="PayPal">
      <rect width="40" height="26" rx="4" fill="#fff" stroke="#e5e2da" />
      <text x="20" y="17" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontStyle="italic" fontSize="9" fill="#003087">Pay<tspan fill="#009cde">Pal</tspan></text>
    </svg>
  );
}

export function ApplePayIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 40 26" aria-label="Apple Pay">
      <rect width="40" height="26" rx="4" fill="#fff" stroke="#e5e2da" />
      <text x="20" y="17" textAnchor="middle" fontFamily="Arial" fontWeight="600" fontSize="9" fill="#111">&#63743; Pay</text>
    </svg>
  );
}

// ---- Social icons (lucide dropped brand glyphs) ----
type SocialProps = { size?: number; className?: string };

export function InstagramIcon({ size = 18, className = "" }: SocialProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 18, className = "" }: SocialProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18, className = "" }: SocialProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StarIcon({ filled = true, className = "" }: { filled?: boolean; className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" className={className} aria-hidden>
      <path
        d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78-4.21-4.1 5.82-.85L10 1.5z"
        fill={filled ? "#c9a84c" : "none"}
        stroke="#c9a84c"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
