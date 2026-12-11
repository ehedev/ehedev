import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "ehedev";
const TOKEN = process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error("Missing GH_PAT or GITHUB_TOKEN environment variable.");
  process.exit(1);
}

async function graphql(query, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(JSON.stringify(json.errors || json));
  }
  return json.data;
}

async function fetchStats() {
  const baseData = await graphql(
    `
    query($login: String!) {
      user(login: $login) {
        createdAt
        followers { totalCount }
        repositories(ownerAffiliations: OWNER, privacy: PUBLIC, first: 100) {
          totalCount
          nodes { stargazerCount }
        }
        contributionsCollection {
          contributionYears
        }
      }
    }
    `,
    { login: USERNAME }
  );

  const user = baseData.user;
  const years = user.contributionsCollection.contributionYears || [];

  // Sum commits across every active year on GitHub
  const yearlyCounts = await Promise.all(
    years.map(async (year) => {
      const data = await graphql(
        `
        query($login: String!, $from: DateTime!, $to: DateTime!) {
          user(login: $login) {
            contributionsCollection(from: $from, to: $to) {
              totalCommitContributions
              restrictedContributionsCount
            }
          }
        }
        `,
        {
          login: USERNAME,
          from: `${year}-01-01T00:00:00Z`,
          to: `${year}-12-31T23:59:59Z`,
        }
      );
      const col = data.user.contributionsCollection;
      return data.user.contributionsCollection.totalCommitContributions;
    })
  );

  const totalCommits = yearlyCounts.reduce((a, b) => a + b, 0);
  const totalRepos = user.repositories.totalCount;
  const totalStars = user.repositories.nodes.reduce(
    (sum, r) => sum + r.stargazerCount,
    0
  );
  const totalFollowers = user.followers.totalCount;

  const createdDate = new Date(user.createdAt);
  const yearsOnGitHub = Math.max(
    1,
    Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25))
  );
  const joinedLabel = createdDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const joinedYear = createdDate.getUTCFullYear();

  return {
    totalCommits,
    totalRepos,
    totalStars,
    totalFollowers,
    yearsOnGitHub,
    joinedLabel,
    joinedYear,
  };
}

function calcTier(value, thresholds) {
  // thresholds: [{ min, rank, next }] sorted highest -> lowest
  for (const t of thresholds) {
    if (value >= t.min) {
      const ratio = t.next ? Math.min(1, value / t.next) : 1;
      return { rank: t.rank, barWidth: Math.max(18, Math.round(ratio * 110)) };
    }
  }
  const lowest = thresholds[thresholds.length - 1];
  const ratio = Math.min(1, value / lowest.next);
  return { rank: "C", barWidth: Math.max(18, Math.round(ratio * 110)) };
}

function buildCard({ x, delay, color, title, rank, pillText, valueLabel, barWidth, isSecret = false }) {
  const rankFontSize = rank.length > 1 ? "10.5" : "12";
  const rankY = rank.length > 1 ? "1" : "2";
  const pillFill = isSecret ? "#D2A8FF" : color;

  const emblem = isSecret
    ? `
      <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
      <text x="0" y="5" text-anchor="middle" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="800">${rank}</text>`
    : `
      <path d="M-14 -14 H14 V-4 C14 6 8 12 0 14 C-8 12 -14 6 -14 -4 Z" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M-14 -10 H-20 V-4 C-20 1 -17 4 -13 4 M14 -10 H20 V-4 C20 1 17 4 13 4" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M0 14 V21 M-9 21 H9" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>
      <text x="0" y="${rankY}" text-anchor="middle" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="${rankFontSize}" font-weight="800">${rank}</text>`;

  return `
  <g transform="translate(${x}, 72)">
    <rect width="146" height="214" rx="12" fill="url(#tileBg)" stroke="${color}" stroke-opacity="0.48" stroke-width="1.2"/>
    <rect x="38" y="0" width="70" height="3" rx="1.5" fill="${color}" filter="url(#neon)"/>
    <text x="73" y="26" text-anchor="middle" fill="#C7C6C6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700" letter-spacing="1.5">${title}</text>

    <circle class="breath ${delay}" cx="73" cy="86" r="33" fill="${color}" fill-opacity="0.09" stroke="${color}" stroke-opacity="0.38" stroke-width="1" stroke-dasharray="4 3"/>
    <g transform="translate(73, 86)">
      <g class="float ${delay}" filter="url(#neon)">${emblem}
      </g>
    </g>

    <rect x="37" y="132" width="72" height="19" rx="9.5" fill="${color}" fill-opacity="0.15" stroke="${color}" stroke-opacity="0.52" stroke-width="1"/>
    <text x="73" y="145" text-anchor="middle" fill="${pillFill}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="700" letter-spacing="1">${pillText}</text>

    <text x="73" y="172" text-anchor="middle" fill="#FFFFFF" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="700">${valueLabel}</text>
    <rect x="18" y="188" width="110" height="5" rx="2.5" fill="#181C24"/>
    <rect x="18" y="188" width="${barWidth}" height="5" rx="2.5" fill="${color}" filter="url(#neon)"/>
  </g>`;
}

function generateSVG(stats) {
  const commitsTier = calcTier(stats.totalCommits, [
    { min: 2000, rank: "SSS", next: null },
    { min: 1000, rank: "SS", next: 2000 },
    { min: 500, rank: "S", next: 1000 },
    { min: 250, rank: "A", next: 500 },
    { min: 100, rank: "B", next: 250 },
    { min: 0, rank: "C", next: 100 },
  ]);

  const reposTier = calcTier(stats.totalRepos, [
    { min: 50, rank: "S", next: null },
    { min: 20, rank: "A", next: 50 },
    { min: 10, rank: "B", next: 20 },
    { min: 0, rank: "C", next: 10 },
  ]);

  const expTier = calcTier(stats.yearsOnGitHub, [
    { min: 8, rank: "S", next: null },
    { min: 5, rank: "AA", next: 8 },
    { min: 3, rank: "A", next: 5 },
    { min: 1, rank: "B", next: 3 },
    { min: 0, rank: "C", next: 1 },
  ]);

  const starsTier = calcTier(stats.totalStars, [
    { min: 100, rank: "S", next: null },
    { min: 50, rank: "A", next: 100 },
    { min: 10, rank: "B", next: 50 },
    { min: 0, rank: "C", next: 10 },
  ]);

  const followersTier = calcTier(stats.totalFollowers, [
    { min: 100, rank: "S", next: null },
    { min: 50, rank: "A", next: 100 },
    { min: 10, rank: "B", next: 50 },
    { min: 0, rank: "C", next: 10 },
  ]);

  const cards = [
    buildCard({
      x: 32,
      delay: "d1",
      color: "#02FFFF",
      title: "COMMITS",
      rank: commitsTier.rank,
      pillText: `RANK ${commitsTier.rank}`,
      valueLabel: `${stats.totalCommits} Commits`,
      barWidth: commitsTier.barWidth,
    }),
    buildCard({
      x: 190,
      delay: "d2",
      color: "#61DAFB",
      title: "REPOS",
      rank: reposTier.rank,
      pillText: `RANK ${reposTier.rank}`,
      valueLabel: `${stats.totalRepos} Repos`,
      barWidth: reposTier.barWidth,
    }),
    buildCard({
      x: 348,
      delay: "d3",
      color: "#FFD21E",
      title: "EXPERIENCE",
      rank: expTier.rank,
      pillText: `RANK ${expTier.rank}`,
      valueLabel: `${stats.yearsOnGitHub}+ Years`,
      barWidth: expTier.barWidth,
    }),
    buildCard({
      x: 506,
      delay: "d4",
      color: "#A259FF",
      title: `JOINED ${stats.joinedYear}`,
      rank: "S",
      pillText: "SECRET",
      valueLabel: stats.joinedLabel,
      barWidth: 110,
      isSecret: true,
    }),
    buildCard({
      x: 664,
      delay: "d5",
      color: "#00ADD8",
      title: "STARS",
      rank: starsTier.rank,
      pillText: `RANK ${starsTier.rank}`,
      valueLabel: `${stats.totalStars} Stars`,
      barWidth: starsTier.barWidth,
    }),
    buildCard({
      x: 822,
      delay: "d6",
      color: "#20C6B7",
      title: "FOLLOWERS",
      rank: followersTier.rank,
      pillText: `RANK ${followersTier.rank}`,
      valueLabel: `${stats.totalFollowers} Followers`,
      barWidth: followersTier.barWidth,
    }),
  ].join("\n");

  return `<svg width="1000" height="310" viewBox="0 0 1000 310" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    @keyframes microFloat {
      0%, 100% { transform: translateY(2.5px); }
      50% { transform: translateY(-2.5px); }
    }
    @keyframes scanSweep {
      0% { transform: translateX(-260px); }
      100% { transform: translateX(1060px); }
    }
    @keyframes softBreath {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.9; }
    }
    @keyframes railPulse {
      0% { transform: translateX(-160px); }
      100% { transform: translateX(1040px); }
    }

    .float { animation: microFloat 3.4s ease-in-out infinite; }
    .sweep { animation: scanSweep 5.2s ease-in-out infinite; }
    .breath { animation: softBreath 3.2s ease-in-out infinite; }
    .rail { animation: railPulse 4.2s linear infinite; }

    .d1 { animation-delay: 0s; }
    .d2 { animation-delay: -0.6s; }
    .d3 { animation-delay: -1.2s; }
    .d4 { animation-delay: -1.8s; }
    .d5 { animation-delay: -2.4s; }
    .d6 { animation-delay: -3.0s; }
  </style>

  <defs>
    <linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="310" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="100%" stop-color="#020203"/>
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.035" stroke-width="0.75"/>
    </pattern>

    <linearGradient id="tileBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0E0F12" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#05070A" stop-opacity="0.9"/>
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

    <clipPath id="railClip">
      <rect x="34" y="50" width="932" height="4"/>
    </clipPath>

    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect x="1" y="1" width="998" height="308" rx="14" fill="url(#panelBg)" stroke="#02FFFF" stroke-opacity="0.28" stroke-width="1.5"/>
  <rect x="1" y="1" width="998" height="308" rx="14" fill="url(#hexGrid)"/>

  <g clip-path="url(#headerClip)">
    <polygon class="sweep" points="0,0 220,0 180,56 -40,56" fill="url(#laserBeam)"/>
  </g>

  <path d="M18 38 V18 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 18 H982 V38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M18 272 V292 H38" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>
  <path d="M962 292 H982 V272" stroke="#02FFFF" stroke-width="1.8" stroke-opacity="0.85"/>

  <circle class="breath" cx="42" cy="35" r="3.2" fill="#02FFFF" filter="url(#neon)"/>
  <text x="54" y="40" fill="#02FFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.5">PROFILE TROPHIES</text>
  <text x="966" y="40" text-anchor="end" fill="#C7C6C6" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="2">VAULT   ACHIEVEMENTS</text>
  <text x="866" y="40" fill="#02FFFF" fill-opacity="0.7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700"> &#8226; </text>

  <line x1="34" y1="52" x2="966" y2="52" stroke="#02FFFF" stroke-opacity="0.2" stroke-width="1"/>
  <g clip-path="url(#railClip)">
    <rect class="rail" x="0" y="51" width="140" height="2" rx="1" fill="url(#pulseGrad)" filter="url(#neon)"/>
  </g>
${cards}
</svg>
`;
}

const stats = await fetchStats();
const svg = generateSVG(stats);
const outPath = path.resolve("assets/profile-trophies.svg");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, svg, "utf8");
console.log("Updated assets/profile-trophies.svg:", stats);
