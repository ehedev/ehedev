import fs from "node:fs";
import path from "node:path";

// =========================================================================
// EDIT THIS LIST: Add or remove as many socials as you want (4 per row).
// Supported icons: linkedin, portfolio, instagram, facebook, github, x,
// email, youtube, discord, whatsapp, telegram, huggingface, link
// =========================================================================
const SOCIALS = [
  {
    name: "LINKEDIN",
    handle: "/in/emadwelsayed",
    icon: "linkedin",
    color: "#0A66C2",
  },
  {
    name: "PORTFOLIO",
    handle: "ehedev.vercel.app",
    icon: "portfolio",
    color: "#02FFFF",
  },
  {
    name: "INSTAGRAM",
    handle: "@eheprog",
    icon: "instagram",
    color: "#E4405F",
  },
  {
    name: "FACEBOOK",
    handle: "/eheprog",
    icon: "facebook",
    color: "#1877F2",
  },
  // Add more anytime — a second row of 4 will auto-generate:
  // { name: "EMAIL", handle: "contact@ehedev.com", icon: "email", color: "#EA4335" },
  // { name: "HUGGING FACE", handle: "@eheprog", icon: "huggingface", color: "#FFD21E" },
  // { name: "DISCORD", handle: "@ehedev", icon: "discord", color: "#5865F2" },
  // { name: "X / TWITTER", handle: "@ehedev", icon: "x", color: "#E7E9EA" },
  // { name: "WHATSAPP", handle: "Direct Uplink", icon: "whatsapp", color: "#25D366" },
  // { name: "TELEGRAM", handle: "@ehedev", icon: "telegram", color: "#26A5E4" },
  // { name: "YOUTUBE", handle: "@ehedev", icon: "youtube", color: "#FF0000" },
];

const FOOTER_NODE = "EHEDEV";
const FOOTER_NAME = "EMAD WAGIH ELSAYED";
const FOOTER_STATUS = "SIGNAL LOCKED";

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Vector icons centered around (0, 0)
function getIconMarkup(type, color) {
  switch (type) {
    case "linkedin":
      return `
        <rect x="-10" y="-10" width="20" height="20" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="-4.5" cy="-4.5" r="1.4" fill="${color}"/>
        <path d="M-4.5 -1 V5.5 M0 5.5 V-1 M0 1.2 C0 -1.2 4.8 -1.4 4.8 1.4 V5.5" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "portfolio":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <ellipse cx="0" cy="0" rx="4.5" ry="9.5" fill="none" stroke="${color}" stroke-width="1.3"/>
        <line x1="-9.5" y1="0" x2="9.5" y2="0" stroke="${color}" stroke-width="1.3"/>
        <path d="M-7.5 -4.8 H7.5 M-7.5 4.8 H7.5" stroke="${color}" stroke-opacity="0.7" stroke-width="1"/>`;
    case "instagram":
      return `
        <rect x="-9.5" y="-9.5" width="19" height="19" rx="5.2" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="4.3" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="5.2" cy="-5.2" r="1.2" fill="${color}"/>`;
    case "facebook":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <path d="M2.8 -4.5 H1.2 C-0.4 -4.5 -1 -3.6 -1 -2.1 V6.5 M-3.5 0 H2.6" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
    case "github":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.5"/>
        <path d="M-3 6.5 V4.2 C-5.8 4.8 -6.4 3 -6.4 3 C-6.9 1.8 -7.5 1.5 -7.5 1.5 C-8.4 0.9 -7.4 0.9 -7.4 0.9 C-6.4 1 -5.8 2 -5.8 2 C-4.9 3.5 -3.5 3.1 -2.9 2.8 C-2.8 2.1 -2.5 1.7 -2.2 1.4 C-4.4 1.1 -6.8 0.3 -6.8 -3.5 C-6.8 -4.6 -6.4 -5.5 -5.8 -6.2 C-5.9 -6.5 -6.2 -7.5 -5.7 -8.8 C-5.7 -8.8 -4.9 -9.1 -3 -7.8 C-2.2 -8 -1.1 -8.1 0 -8.1 C1.1 -8.1 2.2 -8 3 -7.8 C4.9 -9.1 5.7 -8.8 5.7 -8.8 C6.2 -7.5 5.9 -6.5 5.8 -6.2 C6.4 -5.5 6.8 -4.6 6.8 -3.5 C6.8 0.3 4.4 1.1 2.2 1.4 C2.6 1.7 3 2.4 3 3.5 V6.5" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "x":
      return `
        <path d="M-7.5 -7.5 L7.5 7.5 M7.5 -7.5 L-7.5 7.5" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M-8.5 -7.5 H-4.5 M4.5 7.5 H8.5" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
    case "email":
      return `
        <rect x="-10" y="-7" width="20" height="14" rx="2.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <path d="M-9 -5.5 L0 1.5 L9 -5.5" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "youtube":
      return `
        <rect x="-10.5" y="-7.2" width="21" height="14.4" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/>
        <polygon points="-2.5,-3.6 4.5,0 -2.5,3.6" fill="${color}"/>`;
    case "discord":
      return `
        <path d="M-7.5 -5.5 C-5.5 -6.5 -3.5 -7 -3.5 -7 L-2.8 -5.5 C-1 -5.8 1 -5.8 2.8 -5.5 L3.5 -7 C3.5 -7 5.5 -6.5 7.5 -5.5 C9.5 -2 10 2.5 9.2 5.5 C7.2 7 4.8 7.5 4.8 7.5 L3.7 5.8 C1.3 6.5 -1.3 6.5 -3.7 5.8 L-4.8 7.5 C-4.8 7.5 -7.2 7 -9.2 5.5 C-10 2.5 -9.5 -2 -7.5 -5.5 Z" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="-3.4" cy="0.5" r="1.4" fill="${color}"/>
        <circle cx="3.4" cy="0.5" r="1.4" fill="${color}"/>`;
    case "whatsapp":
      return `
        <path d="M-7 7.5 L-5.8 3.6 A8.5 8.5 0 1 1 -2.5 6.8 Z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-3.2 -2.8 C-2.5 -3.4 -1.6 -2.2 -1.3 -1.4 C-1 -0.8 -1.6 -0.3 -1.2 0.3 C-0.6 1.2 0.4 1.9 1.3 2.3 C1.9 2.6 2.3 2 2.9 2.3 C3.7 2.7 4.6 3.5 4 4.2 C3.1 5.2 1 4.6 -1.1 2.8 C-3.2 1 -4.1 -1.8 -3.2 -2.8 Z" fill="${color}"/>`;
    case "telegram":
      return `
        <path d="M9 -7.5 L-9.5 -0.5 L-3.5 1.8 L5.5 -4.2 L-0.8 3.2 L-0.8 7.5 L2.6 4.4 L6.5 7.2 Z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`;
    case "huggingface":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="-3.3" cy="-2" r="1.3" fill="${color}"/>
        <circle cx="3.3" cy="-2" r="1.3" fill="${color}"/>
        <path d="M-4.2 2.2 C-2.5 5 2.5 5 4.2 2.2" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
    default:
      return `
        <path d="M-2.5 2.5 L2.5 -2.5 M-1 -6 L3 -6 A4 4 0 0 1 3 2 L1 2 M1 6 L-3 6 A4 4 0 0 1 -3 -2 L-1 -2" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
}

function buildConnectSVG(items) {
  const COLS = 4;
  const CARD_W = 223;
  const CARD_H = 74;
  const GAP_X = 16;
  const GAP_Y = 16;
  const GRID_START_Y = 74;

  const totalRows = Math.max(1, Math.ceil(items.length / COLS));
  const gridHeight = totalRows * CARD_H + (totalRows - 1) * GAP_Y;
  const footerRailY = GRID_START_Y + gridHeight + 24;
  const totalHeight = footerRailY + 50;

  const cardsMarkup = items
    .map((item, idx) => {
      const row = Math.floor(idx / COLS);
      const col = idx % COLS;
      const itemsInRow = Math.min(COLS, items.length - row * COLS);
      const rowWidth = itemsInRow * CARD_W + (itemsInRow - 1) * GAP_X;
      const rowStartX = (1000 - rowWidth) / 2;

      const x = rowStartX + col * (CARD_W + GAP_X);
      const y = GRID_START_Y + row * (CARD_H + GAP_Y);
      const delay = -(idx * 0.45).toFixed(2);
      const color = item.color || "#02FFFF";

      return `
  <g transform="translate(${x}, ${y})">
    <rect width="${CARD_W}" height="${CARD_H}" rx="12" fill="url(#tileBg)" stroke="${color}" stroke-opacity="0.42" stroke-width="1.2"/>
    <rect x="0" y="16" width="3.5" height="42" rx="1.75" fill="${color}" filter="url(#neon)"/>

    <!-- Animated Brand Icon Badge -->
    <circle class="breath" style="animation-delay: ${delay}s;" cx="38" cy="37" r="21" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="3.5 2.5"/>
    <g transform="translate(38, 37)">
      <g class="float" style="animation-delay: ${delay}s;" filter="url(#iconGlow)">
        ${getIconMarkup(item.icon, color)}
      </g>
    </g>

    <!-- Label & Handle -->
    <text x="70" y="33" fill="#FFFFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="700" letter-spacing="1.5">${escapeXml(item.name)}</text>
    <text x="70" y="51" fill="${color}" fill-opacity="0.92" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.2">${escapeXml(item.handle)}</text>

    <!-- Corner Uplink Arrow -->
    <text x="${CARD_W - 14}" y="24" text-anchor="end" fill="${color}" fill-opacity="0.75" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">&#8599;</text>
  </g>`;
    })
    .join("\n");

  return `<svg width="1000" height="${totalHeight}" viewBox="0 0 1000 ${totalHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes microFloat {
      0%, 100% { transform: translateY(2.2px); }
      50% { transform: translateY(-2.2px); }
    }
    @keyframes scanSweep {
      0% { transform: translateX(-260px); }
      100% { transform: translateX(1060px); }
    }
    @keyframes railPulse {
      0% { transform: translateX(-160px); }
      100% { transform: translateX(1040px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.38; }
      50% { opacity: 1; }
    }

    .float { animation: microFloat 3.2s ease-in-out infinite; }
    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .rail { animation: railPulse 4.2s linear infinite; }
    .railReverse { animation: railPulse 4.8s linear infinite reverse; }
    .breath { animation: softBreath 3s ease-in-out infinite; }
  </style>

  <defs>
    <linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="${totalHeight}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="100%" stop-color="#020203"/>
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.035" stroke-width="0.75"/>
    </pattern>

    <linearGradient id="tileBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0E0F12" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#05070A" stop-opacity="0.92"/>
    </linearGradient>

    <linearGradient id="laserBeam" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="pulseGrad" x1="0" y1="0" x2="140" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <clipPath id="headerClip">
      <rect x="2" y="2" width="996" height="52" rx="12"/>
    </clipPath>

    <clipPath id="topRailClip">
      <rect x="34" y="50" width="932" height="4"/>
    </clipPath>

    <clipPath id="botRailClip">
      <rect x="34" y="${footerRailY - 2}" width="932" height="4"/>
    </clipPath>

    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <filter id="iconGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Main Unified HUD Container -->
  <rect x="1" y="1" width="998" height="${totalHeight - 2}" rx="14" fill="url(#panelBg)" stroke="#02FFFF" stroke-opacity="0.28" stroke-width="1.5"/>
  <rect x="1" y="1" width="998" height="${totalHeight - 2}" rx="14" fill="url(#hexGrid)"/>

  <!-- Animated Glass Laser Sweep Across Header -->
  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,56 -40,56" fill="url(#laserBeam)"/>
  </g>

  <!-- HUD Corner Brackets -->
  <path d="M18 38 V18 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 18 H982 V38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M18 ${totalHeight - 38} V${totalHeight - 18} H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 ${totalHeight - 18} H982 V${totalHeight - 38}" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>

  <!-- Section Header -->
  <circle class="breath" cx="42" cy="35" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="54" y="40" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">ESTABLISH UPLINK</text>
  <text x="966" y="40" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">
    COMMS <tspan fill="#02FFFF">&#8226;</tspan> ${items.length} CHANNELS
  </text>

  <!-- Top Cyan Energy Rail -->
  <line x1="34" y1="52" x2="966" y2="52" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <g clip-path="url(#topRailClip)">
    <rect class="rail" x="0" y="51" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <!-- ==================== SOCIAL CHANNELS GRID (4 PER ROW) ==================== -->
${cardsMarkup}

  <!-- ==================== CLOSING TELEMETRY FOOTER ==================== -->
  <line x1="34" y1="${footerRailY}" x2="966" y2="${footerRailY}" stroke="#02FFFF" stroke-opacity="0.18" stroke-width="1"/>
  <g clip-path="url(#botRailClip)">
    <rect class="railReverse" x="0" y="${footerRailY - 1}" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <circle class="breath" cx="246" cy="${footerRailY + 26}" r="3" fill="#02FFFF" filter="url(#neon)"/>
  <text x="508" y="${footerRailY + 30}" text-anchor="middle" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">
    NODE: <tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_NODE)}</tspan>
    &#160;&#160;&#8226;&#160;&#160;${escapeXml(FOOTER_NAME)}
    &#160;&#160;&#8226;&#160;&#160;<tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_STATUS)}</tspan>
  </text>
</svg>
`;
}

const svg = buildConnectSVG(SOCIALS);
const outPath = path.resolve("assets/connect-hud.svg");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, svg, "utf8");
console.log(`Generated assets/connect-hud.svg (${SOCIALS.length} channels)`);
