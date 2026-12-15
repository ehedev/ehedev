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
    url: "https://emadwelsayed.vercel.app",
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

const HEADER_H = 46;
const ROW_H = 84;
const FOOTER_H = 74;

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
  return `<svg width="1000" height="${HEADER_H}" viewBox="0 0 1000 ${HEADER_H}" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.05" stroke-width="0.75"/>
      <path d="M15 34.64 L15 51.96" fill="none" stroke="#FFFFFF" stroke-opacity="0.03" stroke-width="0.75"/>
    </pattern>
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
    <clipPath id="headerClip"><rect x="2" y="2" width="996" height="36" rx="12"/></clipPath>
    <clipPath id="railClip"><rect x="16" y="36" width="968" height="4"/></clipPath>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="0" y="0" width="1000" height="${HEADER_H}" fill="url(#hexGrid)"/>
  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,38 -40,38" fill="url(#laserBeam)"/>
  </g>

  <circle class="breath" cx="20" cy="22" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="32" y="26" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">CONNECT CHANNELS</text>
  <text x="984" y="26" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">SOCIAL<tspan fill="#02FFFF" fill-opacity="1" font-size="15" letter-spacing="0" dx="4" dy="1.2">&#8226;</tspan><tspan dx="6" dy="-1.2">${count} PLATFORMS</tspan></text>

  <line x1="16" y1="38" x2="984" y2="38" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <g clip-path="url(#railClip)">
    <rect class="rail" x="0" y="37" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>
</svg>
`;
}

function buildButtonSVG(item, idx) {
  const color = item.color || "#02FFFF";
  const delay = -(idx * 0.45).toFixed(2);
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  // Aligns 4 equal 233px cards with 12px gaps and 16px outer margins inside 1000px
  const cardX = [16, 11, 6, 1][col];
  const offsetX = -(col * 250);
  const offsetY = -(HEADER_H + row * ROW_H);

  return `<svg width="250" height="${ROW_H}" viewBox="0 0 250 ${ROW_H}" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse" patternTransform="translate(${offsetX}, ${offsetY})">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.05" stroke-width="0.75"/>
      <path d="M15 34.64 L15 51.96" fill="none" stroke="#FFFFFF" stroke-opacity="0.03" stroke-width="0.75"/>
    </pattern>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="iconGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="0" y="0" width="250" height="${ROW_H}" fill="url(#hexGrid)"/>

  <g transform="translate(${cardX}, 5)">
    <rect x="0" y="0" width="233" height="74" rx="12" fill="transparent" stroke="${color}" stroke-opacity="0.45" stroke-width="1.2"/>
    <rect x="0" y="16" width="3.5" height="42" rx="1.75" fill="${color}" filter="url(#neon)"/>

    <circle class="breath" cx="37" cy="37" r="21" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="3.5 2.5"/>
    <g transform="translate(37, 37)">
      <g class="float" filter="url(#iconGlow)">
        ${getIconMarkup(item.icon, color)}
      </g>
    </g>

    <text x="69" y="33" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="15.5" font-weight="700" letter-spacing="1.5">${escapeXml(item.name)}</text>
    <text x="69" y="51" fill="${color}" fill-opacity="0.94" font-family="Inter, system-ui, sans-serif" font-size="13.2">${escapeXml(item.handle)}</text>
    <text x="220" y="24" text-anchor="end" fill="${color}" fill-opacity="0.78" font-family="Inter, system-ui, sans-serif" font-size="15">&#8599;</text>
  </g>
</svg>
`;
}

function buildFooterSVG(totalRows) {
  const offsetY = -(HEADER_H + totalRows * ROW_H);

  return `<svg width="1000" height="${FOOTER_H}" viewBox="0 0 1000 ${FOOTER_H}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes railPulse {
      0% { transform: translateX(-160px); }
      100% { transform: translateX(1040px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .railReverse { animation: railPulse 4.8s linear infinite reverse; }
    .breath { animation: softBreath 2.8s ease-in-out infinite; }
  </style>

  <defs>
    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse" patternTransform="translate(0, ${offsetY})">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.05" stroke-width="0.75"/>
      <path d="M15 34.64 L15 51.96" fill="none" stroke="#FFFFFF" stroke-opacity="0.03" stroke-width="0.75"/>
    </pattern>

    <!-- Bottom-center neon ambient glow (mirrored hero glow) -->
    <radialGradient id="bottomCenterGlow" cx="50%" cy="100%" r="44%" fx="50%" fy="100%">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0.34"/>
      <stop offset="38%" stop-color="#02FFFF" stop-opacity="0.14"/>
      <stop offset="72%" stop-color="#02FFFF" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="bottomEdgeBeam" x1="220" y1="0" x2="780" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="30%" stop-color="#02FFFF" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="#8CFFFF" stop-opacity="1"/>
      <stop offset="70%" stop-color="#02FFFF" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="pulseGrad" x1="0" y1="0" x2="140" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <clipPath id="botRailClip"><rect x="16" y="10" width="968" height="4"/></clipPath>

    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <filter id="wideGlow" x="-30%" y="-200%" width="160%" height="500%">
      <feGaussianBlur stdDeviation="4.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="0" y="0" width="1000" height="${FOOTER_H}" fill="url(#hexGrid)"/>
  <rect x="0" y="0" width="1000" height="${FOOTER_H}" fill="url(#bottomCenterGlow)"/>

  <line x1="16" y1="12" x2="984" y2="12" stroke="#02FFFF" stroke-opacity="0.18" stroke-width="1"/>
  <g clip-path="url(#botRailClip)">
    <rect class="railReverse" x="0" y="11" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <circle class="breath" cx="246" cy="40" r="3" fill="#02FFFF" filter="url(#neon)"/>
  <text x="508" y="44" text-anchor="middle" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">
    <tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_NODE)}</tspan>
    &#160;&#160;<tspan fill="#02FFFF">&#8226;</tspan>&#160;&#160;${escapeXml(FOOTER_NAME)}
    &#160;&#160;<tspan fill="#02FFFF">&#8226;</tspan>&#160;&#160;<tspan fill="#02FFFF" font-weight="700">${escapeXml(FOOTER_STATUS)}</tspan>
  </text>
  <circle class="breath" cx="770" cy="40" r="3" fill="#02FFFF" filter="url(#neon)"/>

  <!-- Centered Bottom Neon Core Line -->
  <rect class="breath" x="220" y="${FOOTER_H - 3}" width="560" height="2.5" rx="1.25" fill="url(#bottomEdgeBeam)" filter="url(#wideGlow)"/>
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

  // Tightly stitched rows of 4 clickable SVG slices (no gaps or blue underline dashes)
  const rows = [];
  for (let i = 0; i < items.length; i += 4) {
    const chunk = items.slice(i, i + 4);
    const links = chunk
      .map((item, offset) => {
        const idx = i + offset;
        return `<a href="${escapeXml(item.url)}" target="_blank" rel="noopener noreferrer"><img src="./assets/connect/social-${idx}.svg" width="24.9%" alt="${escapeXml(item.name)}" /></a>`;
      })
      .join("");
    rows.push(links);
  }

  const block = `<div align="center">
  <a href="#-"><img src="./assets/connect/header.svg" width="100%" alt="Connect Channels Header" /></a><br/>
  ${rows.join("<br/>\n  ")}<br/>
  <a href="#-"><img src="./assets/connect/footer.svg" width="100%" alt="Closing Profile Bar" /></a>
</div>`;

  const updated =
    content.slice(0, startIdx + startTag.length) +
    "\n" +
    block +
    "\n" +
    content.slice(endIdx);

  fs.writeFileSync(readmePath, updated, "utf8");
  console.log("Updated README.md with unified clickable Connect HUD.");
}

// Clean & regenerate assets/connect/
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const totalRows = Math.ceil(SOCIALS.length / 4);

fs.writeFileSync(path.join(OUT_DIR, "header.svg"), buildHeaderSVG(SOCIALS.length), "utf8");
SOCIALS.forEach((item, idx) => {
  fs.writeFileSync(path.join(OUT_DIR, `social-${idx}.svg`), buildButtonSVG(item, idx), "utf8");
});
fs.writeFileSync(path.join(OUT_DIR, "footer.svg"), buildFooterSVG(totalRows), "utf8");

updateReadme(SOCIALS);
console.log(`Generated unified Connect HUD (${SOCIALS.length} channels) in assets/connect/`);
