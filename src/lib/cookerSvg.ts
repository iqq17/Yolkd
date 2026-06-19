// Generates a premium minimalist egg-cooker illustration as an SVG string.
type Palette = {
  id: string;
  bg0: string;
  bg1: string;
  body0: string;
  body1: string;
  body2: string;
  dial: string;
  dialEdge: string;
  accent: string;
};

export function cookerSvg(p: Palette): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800" role="img" aria-label="Yolkd egg cooker">
  <defs>
    <radialGradient id="bg-${p.id}" cx="50%" cy="40%" r="75%">
      <stop offset="0%" stop-color="${p.bg0}"/>
      <stop offset="100%" stop-color="${p.bg1}"/>
    </radialGradient>
    <linearGradient id="body-${p.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.body0}"/>
      <stop offset="55%" stop-color="${p.body1}"/>
      <stop offset="100%" stop-color="${p.body2}"/>
    </linearGradient>
    <linearGradient id="dome-${p.id}" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.30"/>
    </linearGradient>
    <radialGradient id="dial-${p.id}" cx="38%" cy="32%" r="75%">
      <stop offset="0%" stop-color="${p.dial}"/>
      <stop offset="100%" stop-color="${p.dialEdge}"/>
    </radialGradient>
    <radialGradient id="egg-${p.id}" cx="38%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#fffdf7"/>
      <stop offset="100%" stop-color="#ece2cf"/>
    </radialGradient>
  </defs>

  <rect width="800" height="800" fill="url(#bg-${p.id})"/>

  <!-- soft floor shadow -->
  <ellipse cx="400" cy="612" rx="232" ry="40" fill="#000000" opacity="0.10"/>

  <!-- steam -->
  <g stroke="${p.accent}" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.35">
    <path d="M352 196 C 332 168, 372 150, 352 120"/>
    <path d="M400 188 C 380 156, 420 138, 400 104"/>
    <path d="M448 196 C 428 168, 468 150, 448 120"/>
  </g>

  <!-- glass dome -->
  <path d="M236 360 C 236 232, 564 232, 564 360 Z" fill="url(#dome-${p.id})" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
  <path d="M286 348 C 300 280, 360 258, 392 256" stroke="#ffffff" stroke-opacity="0.6" stroke-width="7" fill="none" stroke-linecap="round"/>

  <!-- eggs inside -->
  <g>
    <ellipse cx="338" cy="356" rx="34" ry="44" fill="url(#egg-${p.id})"/>
    <ellipse cx="400" cy="350" rx="36" ry="47" fill="url(#egg-${p.id})"/>
    <ellipse cx="462" cy="356" rx="34" ry="44" fill="url(#egg-${p.id})"/>
  </g>

  <!-- base body -->
  <path d="M214 356 H586 a26 26 0 0 1 26 26 v150 a86 86 0 0 1 -86 86 H274 a86 86 0 0 1 -86 -86 V382 a26 26 0 0 1 26 -26 Z" fill="url(#body-${p.id})"/>
  <!-- rim highlight -->
  <rect x="214" y="356" width="372" height="10" rx="5" fill="#ffffff" opacity="0.18"/>
  <!-- chrome band -->
  <rect x="214" y="388" width="372" height="14" fill="${p.accent}" opacity="0.85"/>

  <!-- dial -->
  <circle cx="400" cy="500" r="56" fill="url(#dial-${p.id})" stroke="${p.accent}" stroke-width="3"/>
  <circle cx="400" cy="500" r="56" fill="none" stroke="#000000" stroke-opacity="0.12" stroke-width="2"/>
  <rect x="396" y="456" width="8" height="22" rx="4" fill="${p.accent}"/>
  <circle cx="400" cy="500" r="6" fill="${p.accent}"/>

  <!-- brand etch -->
  <text x="400" y="588" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="20" letter-spacing="5" fill="${p.accent}" opacity="0.9">YOLKD</text>
</svg>`;
}

export const PALETTES: Palette[] = [
  { id: "black", bg0: "#f3efe7", bg1: "#e6e0d4", body0: "#3a3a3a", body1: "#222222", body2: "#121212", dial: "#4a4a4a", dialEdge: "#1a1a1a", accent: "#c9a84c" },
  { id: "cream", bg0: "#fbf8f1", bg1: "#efe9dc", body0: "#f6f1e7", body1: "#e7ded0", body2: "#d6cab4", dial: "#fbf8f1", dialEdge: "#cfc2a9", accent: "#c9a84c" },
  { id: "gold", bg0: "#faf6ea", bg1: "#efe6cd", body0: "#e7c878", body1: "#c9a84c", body2: "#a4842f", dial: "#f0dca0", dialEdge: "#b08d3a", accent: "#1c1c1c" },
];
