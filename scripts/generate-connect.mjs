import fs from "node:fs";
import path from "node:path";

// =========================================================================
// EDIT ONLY THIS LIST: Add as many socials as you want (auto 4 per row).
// Supported icons: linkedin, portfolio, instagram, facebook, github, x,
// email, youtube, discord, whatsapp, telegram, huggingface, link
// =========================================================================
const SOCIALS = [
  {
    name: "Portfolio",
    handle: "Discover Who am I",
    url: "https:/emadwelsayed.vercel.app",
    icon: "portfolio",
    color: "#02FFFF",
  },
  {
    name: "Linkedin",
    handle: "Professional Network",
    url: "https://www.linkedin.com/in/emadwelsayed",
    icon: "linkedin",
    color: "#0A66C2",
  },
  {
    name: "Behance",
    handle: "Projects Gallery",
    url: "https://www.behance.net/ehecreator",
    icon: "behance",
    color: "#1769FF",
  },
  {
    name: "HuggingFace",
    handle: "AI Models Profile",
    url: "https://huggingface.co/eheprog",
    icon: "huggingface",
    color: "#FFD21E",
  },
  {
    name: "BetterStack",
    handle: "Monitoring Systems",
    url: "https://emadwelsayed.betteruptime.com/",
    icon: "betterstack",
    color: "#5056ED",
  },
  {
    name: "Cal.com",
    handle: "Schedule a Meeting",
    url: "https://cal.com/emadwelsayed/",
    icon: "calcom",
    color: "#E7E9EA",
  },
  {
    name: "Email",
    handle: "Get in Touch",
    url: "mailto:emadprog@icloud.com",
    icon: "email",
    color: "#EA4335",
  },
  {
    name: "Discord",
    handle: "Community Hub",
    url: "https://discord.com/users/697356180816920637",
    icon: "discord",
    color: "#5865F2",
  },
  {
    name: "WhatsApp",
    handle: "Have a Chat with me!",
    url: "https://wa.me/emadwelsayed?text=Hi%20Emad%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!",
    icon: "whatsapp",
    color: "#25D366",
  },
  {
    name: "Telegram",
    handle: "Reach Out Instantly",
    url: "https://t.me/emadwelsayed?text=Hi%20Emad%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!",
    icon: "telegram",
    color: "#26A5E4",
  },
  {
    name: "Facebook",
    handle: "Social Profile",
    url: "https://www.facebook.com/eheprog",
    icon: "facebook",
    color: "#1877F2",
  },
  {
    name: "Instagram",
    handle: "Follow Along",
    url: "https://www.instagram.com/eheprog",
    icon: "instagram",
    color: "#833AB4",
  },
];

const FOOTER_NODE = "EHEDEV";
const FOOTER_NAME = "EMAD WAGIH ELSAYED";
const FOOTER_STATUS = "SIGNAL LOCKED";
const OUT_DIR = path.resolve("assets/connect");

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getIconMarkup(type, color) {
  switch (type) {
    case "portfolio":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <ellipse cx="0" cy="0" rx="4.5" ry="9.5" fill="none" stroke="${color}" stroke-width="1.3"/>
        <line x1="-9.5" y1="0" x2="9.5" y2="0" stroke="${color}" stroke-width="1.3"/>
        <path d="M-7.5 -4.8 H7.5 M-7.5 4.8 H7.5" stroke="${color}" stroke-opacity="0.7" stroke-width="1"/>`;
    case "linkedin":
      return `
        <rect x="-10" y="-10" width="20" height="20" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="-4.5" cy="-4.5" r="1.4" fill="${color}"/>
        <path d="M-4.5 -1 V5.5 M0 5.5 V-1 M0 1.2 C0 -1.2 4.8 -1.4 4.8 1.4 V5.5" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "github":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.5"/>
        <path d="M-3 6.5 V4.2 C-5.8 4.8 -6.4 3 -6.4 3 C-6.9 1.8 -7.5 1.5 -7.5 1.5 C-8.4 0.9 -7.4 0.9 -7.4 0.9 C-6.4 1 -5.8 2 -5.8 2 C-4.9 3.5 -3.5 3.1 -2.9 2.8 C-2.8 2.1 -2.5 1.7 -2.2 1.4 C-4.4 1.1 -6.8 0.3 -6.8 -3.5 C-6.8 -4.6 -6.4 -5.5 -5.8 -6.2 C-5.9 -6.5 -6.2 -7.5 -5.7 -8.8 C-5.7 -8.8 -4.9 -9.1 -3 -7.8 C-2.2 -8 -1.1 -8.1 0 -8.1 C1.1 -8.1 2.2 -8 3 -7.8 C4.9 -9.1 5.7 -8.8 5.7 -8.8 C6.2 -7.5 5.9 -6.5 5.8 -6.2 C6.4 -5.5 6.8 -4.6 6.8 -3.5 C6.8 0.3 4.4 1.1 2.2 1.4 C2.6 1.7 3 2.4 3 3.5 V6.5" fill="none" stroke="${color}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "behance":
      return `
        <text x="-0.5" y="5" text-anchor="middle" fill="${color}" font-family="Inter, -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="14" font-weight="800" letter-spacing="-0.4">Be</text>
        <rect x="1.2" y="-5.2" width="6.8" height="1.7" rx="0.6" fill="${color}"/>`;
    case "huggingface":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="-3.3" cy="-2" r="1.3" fill="${color}"/>
        <circle cx="3.3" cy="-2" r="1.3" fill="${color}"/>
        <path d="M-4.2 2.2 C-2.5 5 2.5 5 4.2 2.2" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
    case "betterstack":
      return `
        <rect x="-8.5" y="0.5" width="3.8" height="9" rx="1.9" transform="rotate(-14 -6.6 5)" fill="none" stroke="${color}" stroke-width="1.5"/>
        <rect x="-2" y="-5" width="3.8" height="14.5" rx="1.9" transform="rotate(-14 -0.1 2.2)" fill="none" stroke="${color}" stroke-width="1.5"/>
        <rect x="4.5" y="-9.5" width="3.8" height="19" rx="1.9" transform="rotate(-14 6.4 0)" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    case "calcom":
      return `
        <text x="0" y="3" text-anchor="middle" fill="${color}" font-family="Inter, -apple-system, BlinkMacSystemFont, system-ui, sans-serif" font-size="8.4" font-weight="800" letter-spacing="-0.25">Cal.com</text>`;
    case "email":
      return `
        <rect x="-10" y="-7" width="20" height="14" rx="2.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <path d="M-9 -5.5 L0 1.5 L9 -5.5" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "discord":
      return `
        <path d="M-7.5 -5.5 C-5.5 -6.5 -3.5 -7 -3.5 -7 L-2.8 -5.5 C-1 -5.8 1 -5.8 2.8 -5.5 L3.5 -7 C3.5 -7 5.5 -6.5 7.5 -5.5 C9.5 -2 10 2.5 9.2 5.5 C7.2 7 4.8 7.5 4.8 7.5 L3.7 5.8 C1.3 6.5 -1.3 6.5 -3.7 5.8 L-4.8 7.5 C-4.8 7.5 -7.2 7 -9.2 5.5 C-10 2.5 -9.5 -2 -7.5 -5.5 Z" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="-3.4" cy="0.5" r="1.4" fill="${color}"/>
        <circle cx="3.4" cy="0.5" r="1.4" fill="${color}"/>`;
    case "whatsapp":
      return `
        <path d="M-8.2 8.2 L-7.36 4.25 A8.5 8.5 0 1 1 -4.0 7.5 Z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-3.1 -3.9 C-2.4 -4.5 -1.5 -3.3 -1.2 -2.5 C-0.9 -1.9 -1.5 -1.4 -1.1 -0.8 C-0.5 0.1 0.5 0.8 1.4 1.2 C2.0 1.5 2.4 0.9 3.0 1.2 C3.8 1.6 4.7 2.4 4.1 3.1 C3.2 4.1 1.1 3.5 -1.0 1.7 C-3.1 -0.1 -4.0 -2.9 -3.1 -3.9 Z" fill="${color}"/>`;
    case "telegram":
      return `
        <path d="M9 -7.5 L-9.5 -0.5 L-3.5 1.8 L5.5 -4.2 L-0.8 3.2 L-0.8 7.5 L2.6 4.4 L6.5 7.2 Z" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`;
    case "facebook":
      return `
        <circle cx="0" cy="0" r="9.5" fill="none" stroke="${color}" stroke-width="1.6"/>
        <path d="M2.8 -4.5 H1.2 C-0.4 -4.5 -1 -3.6 -1 -2.1 V6.5 M-3.5 0 H2.6" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
    case "instagram":
      return `
        <rect x="-9.5" y="-9.5" width="19" height="19" rx="5.2" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="4.3" fill="none" stroke="${color}" stroke-width="1.6"/>
        <circle cx="5.2" cy="-5.2" r="1.2" fill="${color}"/>`;
    case "x":
      return `
        <path d="M-7.5 -7.5 L7.5 7.5 M7.5 -7.5 L-7.5 7.5" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M-8.5 -7.5 H-4.5 M4.5 7.5 H8.5" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
    case "youtube":
      return `
        <rect x="-10.5" y="-7.2" width="21" height="14.4" rx="4" fill="none" stroke="${color}" stroke-width="1.6"/>
        <polygon points="-2.5,-3.6 4.5,0 -2.5,3.6" fill="${color}"/>`;
    default:
      return `
        <path d="M-2.5 2.5 L2.5 -2.5 M-1 -6 L3 -6 A4 4 0 0 1 3 2 L1 2 M1 6 L-3 6 A4 4 0 0 1 -3 -2 L-1 -2" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
}

function buildHeaderSVG(count) {
  return `<svg width="1000" height="58" viewBox="0 0 1000 58" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes scanSweep {
      0% { transform: translateX(-260px); }
      100% { transform: translateX(1060px); }
    }
    @keyframes railPulse {
      0% { transform: translateX(-160px); }
      100% { transform: translateX(1040px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .rail { animation: railPulse 4.2s linear infinite; }
    .breath { animation: softBreath 2.8s ease-in-out infinite; }
  </style>

  <defs>
    <linearGradient id="barBg" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="50%" stop-color="#0E0F12"/>
      <stop offset="100%" stop-color="#05070A"/>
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
    <clipPath id="frameClip"><rect x="1" y="1" width="998" height="56" rx="12"/></clipPath>
    <clipPath id="railClip"><rect x="20" y="51" width="960" height="4"/></clipPath>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="1" y="1" width="998" height="56" rx="12" fill="url(#barBg)" stroke="#02FFFF" stroke-opacity="0.28" stroke-width="1.5"/>
  <g clip-path="url(#frameClip)">
    <polygon class="sweep" points="0,0 220,0 180,58 -40,58" fill="url(#laserBeam)"/>
  </g>

  <path d="M16 32 V14 H34" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M966 14 H984 V32" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>

  <circle class="breath" cx="38" cy="29" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="52" y="34" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">ESTABLISH UPLINK</text>
  <text x="966" y="34" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">
    COMMS <tspan fill="#02FFFF">&#8226;</tspan> ${count} CHANNELS
  </text>

  <line x1="20" y1="53" x2="980" y2="53" stroke="#02FFFF" stroke-opacity="0.18" stroke-width="1"/>
  <g clip-path="url(#railClip)">
    <rect class="rail" x="0" y="52" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>
</svg>
`;
}

function buildButtonSVG(item, idx) {
  const color = item.color || "#02FFFF";
  const delay = -(idx * 0.45).toFixed(2);

  return `<svg width="236" height="74" viewBox="0 0 236 74" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes microFloat {
      0%, 100% { transform: translateY(2.2px); }
      50% { transform: translateY(-2.2px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.38; }
      50% { opacity: 1; }
    }
    .float { animation: microFloat 3.2s ease-in-out infinite; animation-delay: ${delay}s; }
    .breath { animation: softBreath 3s ease-in-out infinite; animation-delay: ${delay}s; }
  </style>

  <defs>
    <linearGradient id="tileBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0E0F12" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#05070A" stop-opacity="0.94"/>
    </linearGradient>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="iconGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="1" y="1" width="234" height="72" rx="12" fill="url(#tileBg)" stroke="${color}" stroke-opacity="0.45" stroke-width="1.2"/>
  <rect x="1" y="16" width="3.5" height="42" rx="1.75" fill="${color}" filter="url(#neon)"/>

  <circle class="breath" cx="38" cy="37" r="21" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="3.5 2.5"/>
  <g transform="translate(38, 37)">
    <g class="float" filter="url(#iconGlow)">
      ${getIconMarkup(item.icon, color)}
    </g>
  </g>

  <text x="70" y="33" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="15.5" font-weight="700" letter-spacing="1.5">${escapeXml(item.name)}</text>
  <text x="70" y="51" fill="${color}" fill-opacity="0.94" font-family="Inter, system-ui, sans-serif" font-size="13.2">${escapeXml(item.handle)}</text>
  <text x="222" y="24" text-anchor="end" fill="${color}" fill-opacity="0.78" font-family="Inter, system-ui, sans-serif" font-size="15">&#8599;</text>
</svg>
`;
}

function buildFooterSVG() {
  return `<svg width="1000" height="58" viewBox="0 0 1000 58" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes railPulse {
      0% { transform: translateX(-160px); }
      100% { transform: translateX(1040px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    .railReverse { animation: railPulse 4.8s linear infinite reverse; }
    .breath { animation: softBreath 2.8s ease-in-out infinite; }
  </style>

  <defs>
    <linearGradient id="footBg" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="50%" stop-color="#0A0D12"/>
      <stop offset="100%" stop-color="#05070A"/>
    </linearGradient>
    <linearGradient id="pulseGrad" x1="0" y1="0" x2="140" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="botRailClip"><rect x="20" y="8" width="960" height="4"/></clipPath>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="1" y="1" width="998" height="56" rx="12" fill="url(#footBg)" stroke="#02FFFF" stroke-opacity="0.24" stroke-width="1.2"/>

  <line x1="20" y1="10" x2="980" y2="10" stroke="#02FFFF" stroke-opacity="0.18" stroke-width="1"/>
  <g clip-path="url(#botRailClip)">
    <rect class="railReverse" x="0" y="9" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <path d="M16 28 V44 H32" stroke="#02FFFF" stroke-width="1.6" stroke-opacity="0.8"/>
  <path d="M968 44 H984 V28" stroke="#02FFFF" stroke-width="1.6" stroke-opacity="0.8"/>

  <circle class="breath" cx="246" cy="34" r="3" fill="#02FFFF" filter="url(#neon)"/>
  <text x="508" y="38" text-anchor="middle" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">
    NODE: <tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_NODE)}</tspan>
    &#160;&#160;&#8226;&#160;&#160;${escapeXml(FOOTER_NAME)}
    &#160;&#160;&#8226;&#160;&#160;<tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_STATUS)}</tspan>
  </text>
</svg>
`;
}

function updateReadme(items) {
  const readmePath = path.resolve("README.md");
  if (!fs.existsSync(readmePath)) return;

  const startTag = "<!-- CONNECT_HUD:START -->";
  const endTag = "<!-- CONNECT_HUD:END -->";
  const content = fs.readFileSync(readmePath, "utf8");

  const startIdx = content.indexOf(startTag);
  const endIdx = content.indexOf(endTag);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    console.warn("CONNECT_HUD markers not found in README.md — skipping README update.");
    return;
  }

  // Group into rows of 4 clickable SVG buttons
  const rows = [];
  for (let i = 0; i < items.length; i += 4) {
    const chunk = items.slice(i, i + 4);
    const links = chunk
      .map((item, offset) => {
        const idx = i + offset;
        return `  <a href="${escapeXml(item.url)}" target="_blank" rel="noopener noreferrer"><img src="./assets/connect/social-${idx}.svg" width="23.8%" alt="${escapeXml(item.name)}" /></a>`;
      })
      .join("\n  &nbsp;\n");
    rows.push(`<p align="center">\n${links}\n</p>`);
  }

  const block = `<div align="center">
  <img src="./assets/connect/header.svg" width="100%" alt="Establish Uplink Header" />
</div>

${rows.join("\n\n")}

<div align="center">
  <img src="./assets/connect/footer.svg" width="100%" alt="Closing Telemetry Bar" />
</div>`;

  const updated =
    content.slice(0, startIdx + startTag.length) +
    "\n" +
    block +
    "\n" +
    content.slice(endIdx);

  fs.writeFileSync(readmePath, updated, "utf8");
  console.log("Updated README.md with clickable Connect HUD.");
}

// Clean & regenerate assets/connect/
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

fs.writeFileSync(path.join(OUT_DIR, "header.svg"), buildHeaderSVG(SOCIALS.length), "utf8");
SOCIALS.forEach((item, idx) => {
  fs.writeFileSync(path.join(OUT_DIR, `social-${idx}.svg`), buildButtonSVG(item, idx), "utf8");
});
fs.writeFileSync(path.join(OUT_DIR, "footer.svg"), buildFooterSVG(), "utf8");

updateReadme(SOCIALS);
console.log(`Generated clickable Connect HUD (${SOCIALS.length} channels) in assets/connect/`);
