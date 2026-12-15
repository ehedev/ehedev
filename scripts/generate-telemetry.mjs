import fs from "node:fs";
import path from "node:path";

const URLS = {
  stats:
    "https://github-readme-stats-mauve-six-49.vercel.app/api?username=ehedev&show_icons=true&include_all_commits=true&count_private=true&disable_animations=true&bg_color=05070a&title_color=02ffff&icon_color=02ffff&text_color=c7c6c6&ring_color=02ffff&border_color=0a3d40&border_radius=12&custom_title=Github+Stats",
  langs:
    "https://github-readme-stats-mauve-six-49.vercel.app/api/top-langs/?username=ehedev&layout=compact&langs_count=8&disable_animations=true&bg_color=05070a&title_color=02ffff&text_color=c7c6c6&border_color=0a3d40&border_radius=12&custom_title=Top+Languages",
  graph:
    "https://github-readme-activity-graph-pink.vercel.app/graph?username=ehedev&bg_color=05070a&color=c7c6c6&line=02ffff&point=ffffff&area=true&area_color=02ffff&border_color=0a3d40&title_color=02ffff&radius=12&custom_title=30+Days+Contributions+Waveform",
};

async function fetchSvg(name, url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "ehedev-telemetry-builder" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${name}: HTTP ${res.status}`);
  }
  const text = await res.text();
  if (!text.includes("<svg")) {
    throw new Error(`Response for ${name} is not a valid SVG.`);
  }
  return text;
}

function makeStaticVisible(svg) {
  const overrideStyle = `<style>
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .ct-line { stroke-dasharray: none !important; stroke-dashoffset: 0 !important; opacity: 1 !important; }
    .ct-point, .stagger, .stat, .header, .lang-name { opacity: 1 !important; }
  </style>`;

  let cleaned = svg
    .replace(/<animate[\s\S]*?(?:\/>|<\/animate>)/gi, "")
    .replace(/(<rect\b[^>]*?)\bfill=["']#05070a["']/gi, '$1fill="transparent"')
    .replace(/fill\s*:\s*#05070a\b/gi, "fill: transparent");

  // Snap the rank grade (e.g. "C") to the exact center of the rank circle
  const circleMatch = cleaned.match(
    /<circle[^>]*class=["'][^"']*rank-circle(?:-rim)?[^"']*["'][^>]*>/i
  );
  if (circleMatch) {
    const cxMatch = circleMatch[0].match(/\bcx=["']([^"']+)["']/i);
    const cyMatch = circleMatch[0].match(/\bcy=["']([^"']+)["']/i);
    const cx = cxMatch ? cxMatch[1] : "-10";
    const cy = cyMatch ? cyMatch[1] : "8";

    cleaned = cleaned.replace(
      /(<g[^>]*class=["'][^"']*rank-text[^"']*["'][^>]*>[\s\S]*?<text\b)([^>]*)(>)/i,
      (_, before, attrs, after) => {
        const strippedAttrs = attrs
          .replace(/\s*\bx=["'][^"']*["']/gi, "")
          .replace(/\s*\by=["'][^"']*["']/gi, "")
          .replace(/\s*\bdy=["'][^"']*["']/gi, "")
          .replace(/\s*\btext-anchor=["'][^"']*["']/gi, "")
          .replace(/\s*\bdominant-baseline=["'][^"']*["']/gi, "")
          .replace(/\s*\balignment-baseline=["'][^"']*["']/gi, "");
        return `${before}${strippedAttrs} x="${cx}" y="${cy}" dy="0.05em" text-anchor="middle" dominant-baseline="central" alignment-baseline="central"${after}`;
      }
    );
  }

  return cleaned.replace(/<\/svg>\s*$/i, `${overrideStyle}\n</svg>`);
}

function getSvgDimensions(svg, fallbackW, fallbackH) {
  const vb = svg.match(/viewBox=["'][\d.\-]+\s+[\d.\-]+\s+([\d.]+)\s+([\d.]+)["']/i);
  if (vb) {
    return { w: parseFloat(vb[1]), h: parseFloat(vb[2]) };
  }
  const w = svg.match(/\bwidth=["']([\d.]+)/i);
  const h = svg.match(/\bheight=["']([\d.]+)/i);
  return {
    w: w ? parseFloat(w[1]) : fallbackW,
    h: h ? parseFloat(h[1]) : fallbackH,
  };
}

function toDataUri(svg) {
  return `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
}

async function run() {
  const [rawStats, rawLangs, rawGraph] = await Promise.all([
    fetchSvg("stats", URLS.stats),
    fetchSvg("langs", URLS.langs),
    fetchSvg("graph", URLS.graph),
  ]);

  const statsSvg = makeStaticVisible(rawStats);
  const langsSvg = makeStaticVisible(rawLangs);
  const graphSvg = makeStaticVisible(rawGraph);

  const PAD = 16;
  const GAP = 14;
  const INNER_W = 1000 - PAD * 2; // 968px
  const ROW1_Y = 52;

  const statsDim = getSvgDimensions(statsSvg, 467, 195);
  const langsDim = getSvgDimensions(langsSvg, 300, 195);
  const graphDim = getSvgDimensions(graphSvg, 1200, 420);

  // Scale Row 1 cards to share the exact same height and fill 968px edge-to-edge
  const r1 = statsDim.w / statsDim.h;
  const r2 = langsDim.w / langsDim.h;
  const row1H = Math.round((INNER_W - GAP) / (r1 + r2));
  const statsW = Math.round(row1H * r1);
  const langsW = INNER_W - GAP - statsW;
  const langsX = PAD + statsW + GAP;

  // Scale Row 2 waveform to fill 968px cleanly
  const row2Y = ROW1_Y + row1H + GAP;
  const row2H = Math.round(INNER_W * (graphDim.h / graphDim.w));

  const totalHeight = row2Y + row2H + PAD;

  const unifiedSvg = `<svg width="1000" height="${totalHeight}" viewBox="0 0 1000 ${totalHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes scanSweep {
      0% { transform: translateX(-260px); }
      100% { transform: translateX(1060px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.9; }
    }

    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .breath { animation: softBreath 3.2s ease-in-out infinite; }
  </style>
  
  <defs>
    <linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="${totalHeight}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A" />
      <stop offset="100%" stop-color="#020203" />
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.05" stroke-width="0.75" />
      <path d="M15 34.64 L15 51.96" fill="none" stroke="#FFFFFF" stroke-opacity="0.03" stroke-width="0.75" />
    </pattern>

    <linearGradient id="laserBeam" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="1"/>
      <stop offset="50%" stop-color="#02FFFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </linearGradient>

    <clipPath id="headerClip">
      <rect x="2" y="2" width="996" height="36" rx="12"/>
    </clipPath>

    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  <rect x="1" y="1" width="998" height="${totalHeight - 2}" rx="14" fill="url(#hexGrid)" />

  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,38 -40,38" fill="url(#laserBeam)"/>
  </g>

  <circle class="breath" cx="20" cy="22" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="32" y="26" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">TELEMETRY ANALYTICS</text>
  <text x="984" y="26" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">METRICS<tspan fill="#02FFFF" fill-opacity="1" font-size="15" letter-spacing="0" dx="4" dy="1.2">&#8226;</tspan><tspan dx="6" dy="-1.2">ANALYTICS</tspan></text>

  <line x1="16" y1="38" x2="984" y2="38" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <rect x="16" y="37" width="175" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>

  <image x="${PAD}" y="${ROW1_Y}" width="${statsW}" height="${row1H}" preserveAspectRatio="xMidYMid meet" href="${toDataUri(statsSvg)}" />
  <image x="${langsX}" y="${ROW1_Y}" width="${langsW}" height="${row1H}" preserveAspectRatio="xMidYMid meet" href="${toDataUri(langsSvg)}" />
  <image x="${PAD}" y="${row2Y}" width="${INNER_W}" height="${row2H}" preserveAspectRatio="xMidYMid meet" href="${toDataUri(graphSvg)}" />
</svg>
`;

  const outPath = path.resolve("assets/telemetry.svg");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, unifiedSvg, "utf8");
  console.log(`Generated assets/telemetry.svg (1000x${totalHeight})`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
