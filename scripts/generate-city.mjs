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

function getPalette(count, maxCount) {
  if (count === 0) {
    return { top: "#10161F", left: "#090D13", right: "#06080C", stroke: "#02FFFF", strokeOp: 0.1, glow: false };
  }
  const ratio = count / Math.max(maxCount, 1);
  if (ratio <= 0.25) {
    return { top: "#0B6E7D", left: "#064752", right: "#042E36", stroke: "#02FFFF", strokeOp: 0.28, glow: false };
  }
  if (ratio <= 0.5) {
    return { top: "#03A9B8", left: "#027482", right: "#014D57", stroke: "#02FFFF", strokeOp: 0.45, glow: false };
  }
  if (ratio <= 0.78) {
    return { top: "#02E2ED", left: "#009CA8", right: "#006973", stroke: "#7DF9FF", strokeOp: 0.65, glow: true };
  }
  return { top: "#8CFFFF", left: "#02D4E0", right: "#008B99", stroke: "#FFFFFF", strokeOp: 0.85, glow: true };
}

function buildCitySVG(calendar) {
  const weeks = calendar.weeks || [];
  const allDays = weeks.flatMap((w) => w.contributionDays);
  const maxCount = Math.max(...allDays.map((d) => d.contributionCount), 1);
  const activeDays = allDays.filter((d) => d.contributionCount > 0).length;

  const tw = 14.5;
  const th = 5.2;
  const dx = tw * 0.82;
  const dy = th * 0.82;
  const originX = 166.5;
  const originY = 148;

  const towers = [];
  const beacons = [];

  for (let w = 0; w < weeks.length; w++) {
    const days = weeks[w].contributionDays;
    for (let d = 0; d < days.length; d++) {
      const count = days[d].contributionCount;
      const cx = originX + (w - d) * tw;
      const cy = originY + (w + d) * th;

      const h =
        count === 0
          ? 2.5
          : Math.min(76, Math.max(8, Math.round(Math.pow(count / maxCount, 0.72) * 74)));

      const pal = getPalette(count, maxCount);

      const topPts = `${cx.toFixed(1)},${(cy - h - dy).toFixed(1)} ${(cx + dx).toFixed(1)},${(cy - h).toFixed(1)} ${cx.toFixed(1)},${(cy - h + dy).toFixed(1)} ${(cx - dx).toFixed(1)},${(cy - h).toFixed(1)}`;
      const leftPts = `${(cx - dx).toFixed(1)},${(cy - h).toFixed(1)} ${cx.toFixed(1)},${(cy - h + dy).toFixed(1)} ${cx.toFixed(1)},${(cy + dy).toFixed(1)} ${(cx - dx).toFixed(1)},${cy.toFixed(1)}`;
      const rightPts = `${cx.toFixed(1)},${(cy - h + dy).toFixed(1)} ${(cx + dx).toFixed(1)},${(cy - h).toFixed(1)} ${(cx + dx).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + dy).toFixed(1)}`;

      const filterAttr = pal.glow ? ` filter="url(#towerGlow)"` : "";

      towers.push(
        `<g>` +
          `<polygon points="${leftPts}" fill="${pal.left}"/>` +
          `<polygon points="${rightPts}" fill="${pal.right}"/>` +
          `<polygon points="${topPts}" fill="${pal.top}" stroke="${pal.stroke}" stroke-opacity="${pal.strokeOp}" stroke-width="0.6"${filterAttr}/>` +
          `</g>`
      );

      if (count >= Math.max(3, Math.ceil(maxCount * 0.7))) {
        const delay = `d${(w % 4) + 1}`;
        beacons.push(
          `<g class="beacon ${delay}">` +
            `<line x1="${cx.toFixed(1)}" y1="${(cy - h).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy - h - 18).toFixed(1)}" stroke="#02FFFF" stroke-width="1" stroke-opacity="0.75"/>` +
            `<circle cx="${cx.toFixed(1)}" cy="${(cy - h - 18).toFixed(1)}" r="2" fill="#FFFFFF" filter="url(#neon)"/>` +
            `</g>`
        );
      }
    }
  }

  return `<svg width="1000" height="500" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    @keyframes skylineScan {
      0% { transform: translateX(-180px); opacity: 0; }
      15% { opacity: 0.55; }
      85% { opacity: 0.55; }
      100% { transform: translateX(1060px); opacity: 0; }
    }

    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .rail { animation: railPulse 4.2s linear infinite; }
    .breath { animation: softBreath 3s ease-in-out infinite; }
    .beacon { animation: softBreath 2.6s ease-in-out infinite; }
    .cityScan { animation: skylineScan 7.5s linear infinite; }

    .d1 { animation-delay: 0s; }
    .d2 { animation-delay: -0.7s; }
    .d3 { animation-delay: -1.4s; }
    .d4 { animation-delay: -2.1s; }
  </style>

  <defs>
    <linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="100%" stop-color="#020203"/>
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.035" stroke-width="0.75"/>
    </pattern>

    <radialGradient id="cityGlow" cx="50%" cy="56%" r="48%">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0"/>
    </radialGradient>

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

    <linearGradient id="radarGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#02FFFF" stop-opacity="0"/>
      <stop offset="85%" stop-color="#02FFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#02FFFF" stop-opacity="0.45"/>
    </linearGradient>

    <clipPath id="headerClip">
      <rect x="2" y="2" width="996" height="52" rx="12"/>
    </clipPath>

    <clipPath id="railClip">
      <rect x="34" y="50" width="932" height="4"/>
    </clipPath>

    <clipPath id="cityClip">
      <rect x="16" y="56" width="968" height="398" rx="8"/>
    </clipPath>

    <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <filter id="towerGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.6" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect x="1" y="1" width="998" height="498" rx="14" fill="url(#panelBg)" stroke="#02FFFF" stroke-opacity="0.28" stroke-width="1.5"/>
  <rect x="1" y="1" width="998" height="498" rx="14" fill="url(#hexGrid)"/>
  <rect x="1" y="56" width="998" height="400" fill="url(#cityGlow)"/>

  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,56 -40,56" fill="url(#laserBeam)"/>
  </g>

  <path d="M18 38 V18 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 18 H982 V38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M18 462 V482 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 482 H982 V462" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>

  <circle class="breath" cx="42" cy="35" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="54" y="40" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">3D GITHUB CITY</text>
  <text x="966" y="40" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">SKYLINE   365_DAYS</text>
  <text x="887" y="40" fill="#02FFFF" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700"> &#8226; </text>

  <line x1="34" y1="52" x2="966" y2="52" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <g clip-path="url(#railClip)">
    <rect class="rail" x="0" y="51" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>

  <g clip-path="url(#cityClip)">
    ${towers.join("\n    ")}
    ${beacons.join("\n    ")}
    <rect class="cityScan" x="0" y="56" width="120" height="398" fill="url(#radarGrad)"/>
  </g>

  <line x1="34" y1="454" x2="966" y2="454" stroke="#02FFFF" stroke-opacity="0.16" stroke-width="1"/>
  <text x="34" y="476" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="1.4">
    TOTAL: <tspan fill="#02FFFF" font-weight="700">${calendar.totalContributions}</tspan>
    &#160;&#160;|&#160;&#160;PEAK DAY: <tspan fill="#02FFFF" font-weight="700">${maxCount}</tspan>
    &#160;&#160;|&#160;&#160;ACTIVE DAYS: <tspan fill="#02FFFF" font-weight="700">${activeDays}</tspan>
  </text>

  <g transform="translate(796, 466)">
    <text x="0" y="10" fill="#C7C6C6" fill-opacity="0.65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" letter-spacing="1">LESS</text>
    <rect x="34" y="1" width="11" height="11" rx="2.5" fill="#10161F" stroke="#02FFFF" stroke-opacity="0.25" stroke-width="0.8"/>
    <rect x="50" y="1" width="11" height="11" rx="2.5" fill="#0B6E7D"/>
    <rect x="66" y="1" width="11" height="11" rx="2.5" fill="#03A9B8"/>
    <rect x="82" y="1" width="11" height="11" rx="2.5" fill="#02E2ED"/>
    <rect x="98" y="1" width="11" height="11" rx="2.5" fill="#8CFFFF" filter="url(#neon)"/>
    <text x="118" y="10" fill="#C7C6C6" fill-opacity="0.65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" letter-spacing="1">MORE</text>
  </g>
</svg>
`;
}

function buildInspectorMarkdown(calendar) {
  const allDays = (calendar.weeks || []).flatMap((w) => w.contributionDays);
  const activeDays = allDays.filter((d) => d.contributionCount > 0);
  const maxCount = Math.max(...allDays.map((d) => d.contributionCount), 1);
  const avgActive = activeDays.length
    ? (calendar.totalContributions / activeDays.length).toFixed(1)
    : "0.0";

  const formatDate = (iso) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

  const formatMonth = (ym) => {
    const [y, m] = ym.split("-");
    return new Date(Date.UTC(Number(y), Number(m) - 1, 1)).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  // Top 5 tallest towers
  const topDays = [...activeDays]
    .sort((a, b) => b.contributionCount - a.contributionCount)
    .slice(0, 5);

  const towerRows = topDays.length
    ? topDays
        .map((d, i) => {
          const ratio = d.contributionCount / maxCount;
          const tier =
            ratio >= 0.85
              ? "`NEON SPIRE`"
              : ratio >= 0.55
              ? "`HIGH-RISE`"
              : "`MID-RISE`";
          return `| **#0${i + 1}** | \`${formatDate(d.date)}\` | **${d.contributionCount}** commits | ${tier} |`;
        })
        .join("\n")
    : `| **#01** | — | 0 commits | \`STANDBY\` |`;

  // Monthly districts (last 6 months)
  const monthMap = new Map();
  for (const d of allDays) {
    const ym = d.date.slice(0, 7);
    const entry = monthMap.get(ym) || { commits: 0, active: 0 };
    entry.commits += d.contributionCount;
    if (d.contributionCount > 0) entry.active += 1;
    monthMap.set(ym, entry);
  }

  const recentMonths = [...monthMap.entries()].slice(-6).reverse();
  const maxMonthCommits = Math.max(...recentMonths.map(([, v]) => v.commits), 1);

  const districtRows = recentMonths
    .map(([ym, v]) => {
      const filled = Math.round((v.commits / maxMonthCommits) * 10);
      const bar = "█".repeat(filled) + "░".repeat(10 - filled);
      return `| **${formatMonth(ym)}** | **${v.commits}** | ${v.active} days | \`${bar}\` |`;
    })
    .join("\n");

  const updatedUTC = new Date().toISOString().slice(0, 10);

  return `<details>
<summary><b>⚡ INSPECT CITY SECTORS &amp; PEAK TOWERS (CLICK TO EXPAND)</b></summary>
<br/>

**TELEMETRY SNAPSHOT:** \`${calendar.totalContributions} TOTAL\` · \`${activeDays.length} ACTIVE DAYS\` · \`${avgActive} AVG / ACTIVE DAY\` · \`SYNCED ${updatedUTC}\`

#### 🏙️ Tallest Towers (Peak Contribution Days)

| Rank | Date | Output | Structure Tier |
| :---: | :---: | :---: | :---: |
${towerRows}

#### 📡 District Activity (Last 6 Months)

| District | Contributions | Active Days | Power Grid |
| :---: | :---: | :---: | :---: |
${districtRows}

</details>`;
}

function updateReadme(inspectorMd) {
  const readmePath = path.resolve("README.md");
  if (!fs.existsSync(readmePath)) return;

  const startTag = "<!-- CITY_INSPECTOR:START -->";
  const endTag = "<!-- CITY_INSPECTOR:END -->";
  const content = fs.readFileSync(readmePath, "utf8");

  const startIdx = content.indexOf(startTag);
  const endIdx = content.indexOf(endTag);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    console.warn("CITY_INSPECTOR markers not found in README.md — skipping README update.");
    return;
  }

  const updated =
    content.slice(0, startIdx + startTag.length) +
    "\n" +
    inspectorMd +
    "\n" +
    content.slice(endIdx);

  fs.writeFileSync(readmePath, updated, "utf8");
  console.log("Updated README.md city inspector drawer.");
}

const calendar = await fetchCalendar();
const svg = buildCitySVG(calendar);
const outPath = path.resolve("assets/github-city.svg");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, svg, "utf8");
console.log("Updated assets/github-city.svg — total:", calendar.totalContributions);

const inspectorMd = buildInspectorMarkdown(calendar);
updateReadme(inspectorMd);
