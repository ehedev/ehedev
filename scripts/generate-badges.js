const fs = require('fs');
const https = require('https');

const USERNAME = 'ehedev';
const API_HOST = ['api', 'github', 'com'].join('.');
const KOMAREV_HOST = ['komarev', 'com'].join('.');
const SVG_NS = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');

function fetchGitHub(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: API_HOST,
      path,
      headers: {
        'User-Agent': 'GitHub-Badge-Generator',
        'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`
      }
    };
    https.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

function fetchProfileViews() {
  return new Promise((resolve) => {
    const options = {
      hostname: KOMAREV_HOST,
      path: `/ghpvc/?username=${USERNAME}&base=100`,
      headers: { 'User-Agent': 'GitHub-Badge-Generator' }
    };
    https.get(options, (res) => {
      let svg = '';
      res.on('data', chunk => svg += chunk);
      res.on('end', () => {
        const matches = [...svg.matchAll(/<text[^>]*>(\d+)<\/text>/g)];
        const count = matches.length ? matches[matches.length - 1][1] : '107';
        resolve(count);
      });
    }).on('error', () => resolve('107'));
  });
}

function makeBadgeSVG(label, value) {
  const charWidth = 8.2;
  const labelWidth = Math.round(label.length * charWidth + 24);
  const valueWidth = Math.round(String(value).length * charWidth + 24);
  const totalWidth = labelWidth + valueWidth;

  return `<svg xmlns="${SVG_NS}" width="${totalWidth}" height="32" viewBox="0 0 ${totalWidth} 32">
  <defs>
    <linearGradient id="badgeBg" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#05070A"/>
      <stop offset="100%" stop-color="#020203"/>
    </linearGradient>

    <pattern id="hexGrid" width="30" height="51.96" patternUnits="userSpaceOnUse" patternTransform="scale(0.5)">
      <path d="M15 0 L30 8.66 L30 25.98 L15 34.64 L0 25.98 L0 8.66 Z" fill="none" stroke="#02FFFF" stroke-opacity="0.065" stroke-width="0.75"/>
      <path d="M15 34.64 L15 51.96" fill="none" stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="0.75"/>
    </pattern>

    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#02ffff" flood-opacity="0.65"/>
    </filter>
  </defs>

  <rect x="2" y="2" width="${totalWidth - 4}" height="28" rx="4" fill="transparent" stroke="#02ffff" stroke-width="0.6" filter="url(#glow)"/>
  <rect x="2" y="2" width="${totalWidth - 4}" height="28" rx="4" fill="url(#hexGrid)"/>

  <text x="${labelWidth / 2}" y="20" fill="#dedfe0" stroke="none" font-family="Verdana, sans-serif" font-size="11" font-weight="400" letter-spacing="1" text-anchor="middle">${label}</text>
  <line x1="${labelWidth}" y1="6" x2="${labelWidth}" y2="26" stroke="#02ffff" stroke-opacity="0.8" stroke-width="0.8"/>
  <text x="${labelWidth + valueWidth / 2}" y="20" fill="#dedfe0" stroke="none" font-family="Verdana, sans-serif" font-size="11" font-weight="500" letter-spacing="1" text-anchor="middle">${value}</text>
</svg>`;
}

async function run() {
  const [user, repos, profileViews] = await Promise.all([
    fetchGitHub(`/users/${USERNAME}`),
    fetchGitHub(`/users/${USERNAME}/repos?per_page=100&type=owner`),
    fetchProfileViews()
  ]);

  const followers = user.followers ?? 0;
  const publicRepos = user.public_repos ?? 0;
  const totalStars = Array.isArray(repos)
    ? repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
    : 0;

  fs.mkdirSync('badges', { recursive: true });
  fs.writeFileSync('badges/views.svg', makeBadgeSVG('PROFILE VIEWS', profileViews));
  fs.writeFileSync('badges/repos.svg', makeBadgeSVG('REPOSITORIES', publicRepos));
  fs.writeFileSync('badges/followers.svg', makeBadgeSVG('FOLLOWERS', followers));
  fs.writeFileSync('badges/stars.svg', makeBadgeSVG('TOTAL STARS', totalStars));
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
