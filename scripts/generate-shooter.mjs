import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "ehedev";
const TOKEN = process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error("Missing GITHUB_TOKEN environment variable.");
  process.exit(1);
}

async function fetchCalendar() {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                    date
                  }
                }
              }
            }
          }
        }
      `,
      variables: { login: USERNAME },
    }),
  });

  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(JSON.stringify(json.errors || json));
  }
  return json.data.user.contributionsCollection.contributionCalendar;
}

function getBlockColor(count, maxCount) {
  if (count === 0) return null;
  const ratio = count / Math.max(maxCount, 1);
  if (ratio <= 0.25) return { fill: "#0B6E7D", stroke: "#02FFFF", glow: false };
  if (ratio <= 0.5) return { fill: "#03A9B8", stroke: "#02FFFF", glow: false };
  if (ratio <= 0.78) return { fill: "#02E2ED", stroke: "#7DF9FF", glow: true };
  return { fill: "#8CFFFF", stroke: "#FFFFFF", glow: true };
}

function buildShooterSVG(calendar) {
  const weeks = (calendar.weeks || []).slice(-52);
  const allDays = weeks.flatMap((w) => w.contributionDays);
  const maxCount = Math.max(...allDays.map((d) => d.contributionCount), 1);
  const activeCount = allDays.filter((d) => d.contributionCount > 0).length;

  // Grid geometry inside 1000x340 canvas
  const startX = 32;
  const startY = 74;
  const cellW = 15;
  const cellH = 13;
  const stepX = 18;
  const stepY = 16;
  const shipY = 266;

  // Collect all grid cells and active targets (bottom-up per column so shots never pass through lower blocks)
  const cells = [];
  const activeTargets = [];

  for (let w = 0; w < weeks.length; w++) {
    const days = weeks[w].contributionDays;
    for (let d = days.length - 1; d >= 0; d--) {
      const count = days[d].contributionCount;
      const x = startX + w * stepX;
      const y = startY + d * stepY;
      const cx = x + cellW / 2;
      const cy = y + cellH / 2;
      const key = `${w}_${d}`;
      const style = getBlockColor(count, maxCount);

      cells.push({ key, x, y, cx, cy, count, style });
      if (count > 0) {
        activeTargets.push({ key, x, y, cx, cy, count });
      }
    }
  }

  // Cap animated wave to 24 targets for smooth, lightweight CSS playback
  const MAX_TARGETS = 24;
  let waveTargets = [];
  if (activeTargets.length <= MAX_TARGETS) {
    waveTargets = activeTargets;
  } else {
    const stride = activeTargets.length / MAX_TARGETS;
    for (let i = 0; i < MAX_TARGETS; i++) {
      waveTargets.push(activeTargets[Math.floor(i * stride)]);
    }
  }

  // Fallback patrol wave if account has 0 public commits in the past year
  if (waveTargets.length === 0) {
    for (let i = 0; i < 8; i++) {
      const w = 4 + i * 6;
      waveTargets.push({
        key: `patrol_${i}`,
        x: startX + w * stepX,
        y: startY + 3 * stepY,
        cx: startX + w * stepX + cellW / 2,
        cy: startY + 3 * stepY + cellH / 2,
        count: 1,
      });
    }
  }

  const N = waveTargets.length;
  const duration = Math.max(12, Math.min(22, Math.round(N * 0.95)));
  const activeSpan = 88; // 0% -> 88% combat, 88% -> 100% return & wave respawn
  const slot = activeSpan / N;

  const targetMap = new Map();
  const shipFrames = [];
  const laserCSS = [];
  const boomCSS = [];
  const cellCSS = [];
  const lasersSVG = [];
  const boomsSVG = [];

  const firstX = waveTargets[0].cx;
  shipFrames.push(`0% { transform: translateX(${firstX.toFixed(1)}px); }`);

  waveTargets.forEach((t, i) => {
    const tStart = i * slot;
    const tArrive = tStart + slot * 0.42;
    const tFire = tArrive + slot * 0.06;
    const tHit = tFire + slot * 0.28;
    const tFade = Math.min(93, tHit + 2.4);

    targetMap.set(t.key, i);

    shipFrames.push(
      `${tArrive.toFixed(2)}% { transform: translateX(${t.cx.toFixed(1)}px); }`,
      `${tHit.toFixed(2)}% { transform: translateX(${t.cx.toFixed(1)}px); }`
    );

    // Laser bolt travels upward from ship nose to target center
    const travelY = t.cy - (shipY - 16);
    laserCSS.push(`
    @keyframes laser_${i} {
      0%, ${(tFire - 0.1).toFixed(2)}% { opacity: 0; transform: translateY(0px); }
      ${tFire.toFixed(2)}% { opacity: 1; transform: translateY(0px); }
      ${tHit.toFixed(2)}% { opacity: 1; transform: translateY(${travelY.toFixed(1)}px); }
      ${(tHit + 0.3).toFixed(2)}%, 100% { opacity: 0; transform: translateY(${travelY.toFixed(1)}px); }
    }
    .l_${i} { animation: laser_${i} ${duration}s linear infinite; }`);

    lasersSVG.push(
      `<g transform="translate(${t.cx.toFixed(1)}, ${shipY - 16})">` +
        `<rect class="l_${i}" x="-1.5" y="-12" width="3" height="14" rx="1.5" fill="#02FFFF" filter="url(#neon)"/>` +
        `</g>`
    );

    // Impact shockwave ring at target center
    boomCSS.push(`
    @keyframes boom_${i} {
      0%, ${(tHit - 0.1).toFixed(2)}% { opacity: 0; transform: scale(0.2); }
      ${tHit.toFixed(2)}% { opacity: 1; transform: scale(0.6); }
      ${tFade.toFixed(2)}% { opacity: 0; transform: scale(1.9); }
      100% { opacity: 0; transform: scale(1.9); }
    }
    .b_${i} { animation: boom_${i} ${duration}s ease-out infinite; }`);

    boomsSVG.push(
      `<g transform="translate(${t.cx.toFixed(1)}, ${t.cy.toFixed(1)})">` +
        `<circle class="b_${i}" cx="0" cy="0" r="8" fill="none" stroke="#8CFFFF" stroke-width="1.8" filter="url(#neon)"/>` +
        `</g>`
    );

    // Target cell gets destroyed on hit and respawns cleanly at end of loop
    cellCSS.push(`
    @keyframes cell_${i} {
      0%, ${tHit.toFixed(2)}% { opacity: 1; }
      ${(tHit + 0.5).toFixed(2)}%, 94% { opacity: 0.08; }
      98.5%, 100% { opacity: 1; }
    }
    .c_${i} { animation: cell_${i} ${duration}s linear infinite; }`);
  });

  shipFrames.push(`96%, 100% { transform: translateX(${firstX.toFixed(1)}px); }`);

  // Render contribution grid blocks
  const gridSVG = cells
    .map((c) => {
      if (!c.style) {
        return `<rect x="${c.x}" y="${c.y}" width="${cellW}" height="${cellH}" rx="2.5" fill="#0C1118" stroke="#02FFFF" stroke-opacity="0.08" stroke-width="0.6"/>`;
      }
      const targetIdx = targetMap.get(c.key);
      const cls = targetIdx !== undefined ? ` class="c_${targetIdx}"` : "";
      const flt = c.style.glow ? ` filter="url(#blockGlow)"` : "";
      return `<rect${cls} x="${c.x}" y="${c.y}" width="${cellW}" height="${cellH}" rx="2.5" fill="${c.style.fill}" stroke="${c.style.stroke}" stroke-opacity="0.5" stroke-width="0.7"${flt}/>`;
    })
    .join("\n    ");

  // Ambient twinkling starfield in lower combat zone
  const stars = [
    [78, 210], [164, 232], [248, 206], [336, 240], [428, 214],
    [518, 236], [612, 208], [704, 238], [798, 212], [892, 234], [944, 204],
  ]
    .map(
      ([sx, sy], idx) =>
        `<circle class="star s${(idx % 3) + 1}" cx="${sx}" cy="${sy}" r="${idx % 2 === 0 ? 1.3 : 0.9}" fill="#02FFFF"/>`
    )
    .join("\n    ");

  return `<svg width="1000" height="340" viewBox="0 0 1000 340" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    @keyframes thrusterFlicker {
      0%, 100% { opacity: 0.55; transform: scaleY(0.85); }
      50% { opacity: 1; transform: scaleY(1.25); }
    }
    @keyframes shipPatrol {
      ${shipFrames.join("\n      ")}
    }

    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .rail { animation: railPulse 4.2s linear infinite; }
    .breath { animation: softBreath 3s ease-in-out infinite; }
    .star { animation: softBreath 2.8s ease-in-out infinite; }
    .s1 { animation-delay: 0s; }
    .s2 { animation-delay: -0.9s; }
    .s3 { animation-delay: -1.8s; }
    .ship { animation: shipPatrol ${duration}s ease-in-out infinite; }
    .thruster { animation: thrusterFlicker 0.35s ease-in-out infinite; }
    ${laserCSS.join("")}
    ${boomCSS.join("")}
    ${cellCSS.join("")}
  </style>

  <defs>
    <linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="340" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="100%" stop-color="#020203"/>
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.035" stroke-width="0.75"/>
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

    <clipPath id="headerClip">
      <rect x="2" y="2" width="996" height="52" rx="12"/>
    </clipPath>

    <clipPath id="railClip">
      <rect x="34" y="50" width="932" height="4"/>
    </clipPath>

    <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <filter id="blockGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Main HUD Container -->
  <rect x="1" y="1" width="998" height="338" rx="14" fill="url(#panelBg)" stroke="#02FFFF" stroke-opacity="0.28" stroke-width="1.5"/>
  <rect x="1" y="1" width="998" height="338" rx="14" fill="url(#hexGrid)"/>

  <!-- Animated Glass Laser Sweep Across Header -->
  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,56 -40,56" fill="url(#laserBeam)"/>
  </g>

  <!-- HUD Corner Brackets -->
  <path d="M18 38 V18 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 18 H982 V38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M18 302 V322 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 322 H982 V302" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>

  <!-- Section Header -->
  <circle class="breath" cx="42" cy="35" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="54" y="40" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">CONTRIBUTION SPACE SHOOTER</text>
  <text x="966" y="40" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">ARCADE   LIVE_GRID</text>
  <text x="881" y="40" fill="#02FFFF" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700"> &#8226; </text>

  <!-- Animated Cyan Energy Rail -->
  <line x1="34" y1="52" x2="966" y2="52" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <g clip-path="url(#railClip)">
    <rect class="rail" x="0" y="51" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <!-- Ambient Stars -->
  ${stars}

  <!-- Contribution Invader Grid -->
  <g>
    ${gridSVG}
  </g>

  <!-- Laser Bolts & Impact Shockwaves -->
  <g>
    ${lasersSVG.join("\n    ")}
    ${boomsSVG.join("\n    ")}
  </g>

  <!-- Cyberpunk Starfighter -->
  <g transform="translate(0, ${shipY})">
    <g class="ship">
      <!-- Engine Thruster -->
      <polygon class="thruster" points="-3,10 3,10 0,20" fill="#02FFFF" filter="url(#neon)"/>
      <!-- Wings & Hull -->
      <polygon points="0,-16 5,-4 15,6 15,10 6,7 4,11 -4,11 -6,7 -15,10 -15,6 -5,-4" fill="#0A131C" stroke="#02FFFF" stroke-width="1.5" stroke-linejoin="round" filter="url(#neon)"/>
      <!-- Cockpit Canopy -->
      <polygon points="0,-8 3,0 0,3 -3,0" fill="#8CFFFF"/>
    </g>
  </g>

  <!-- Bottom Telemetry Status Bar -->
  <line x1="34" y1="296" x2="966" y2="296" stroke="#02FFFF" stroke-opacity="0.16" stroke-width="1"/>
  <text x="34" y="317" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="1.4">
    TARGETS LOCKED: <tspan fill="#02FFFF" font-weight="700">${N}</tspan>
    &#160;&#160;|&#160;&#160;ACTIVE CELLS: <tspan fill="#02FFFF" font-weight="700">${activeCount}</tspan>
    &#160;&#160;|&#160;&#160;COMMITS: <tspan fill="#02FFFF" font-weight="700">${calendar.totalContributions}</tspan>
  </text>
  <text x="966" y="317" text-anchor="end" fill="#02FFFF" fill-opacity="0.82" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700" letter-spacing="1.8">AUTO-PILOT ENGAGED</text>
</svg>
`;
}

const calendar = await fetchCalendar();
const svg = buildShooterSVG(calendar);
const outPath = path.resolve("assets/space-shooter.svg");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, svg, "utf8");
console.log("Updated assets/space-shooter.svg — total:", calendar.totalContributions);
