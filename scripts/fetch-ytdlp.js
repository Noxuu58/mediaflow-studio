// Downloads the official yt-dlp build for this OS into vendor/ (bundled into the app by electron-builder) and checks
// it against the SHA2-256SUMS file published with the same release. Runs automatically before `npm run dist`.
//   node scripts/fetch-ytdlp.js            latest release (skips if vendor/ already has it)
//   YTDLP_VERSION=2026.10.26 node ...      pin a version
// Saved as vendor/yt-dlp.exe on Windows, vendor/yt-dlp (executable) on macOS and Linux.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Release asset for each OS: the standalone builds (no Python needed). yt-dlp_macos is universal (Intel + Apple).
const ASSET = { win32: 'yt-dlp.exe', darwin: 'yt-dlp_macos', linux: process.arch === 'arm64' ? 'yt-dlp_linux_aarch64' : 'yt-dlp_linux' }[process.platform];
const version = process.env.YTDLP_VERSION;
const base = version
  ? `https://github.com/yt-dlp/yt-dlp/releases/download/${version}`
  : 'https://github.com/yt-dlp/yt-dlp/releases/latest/download';
const dir = path.join(__dirname, '..', 'vendor');
const exe = path.join(dir, process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp');

async function get(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

(async () => {
  if (!ASSET) throw new Error(`no yt-dlp build for ${process.platform}`);
  const sums = (await get(`${base}/SHA2-256SUMS`)).toString();
  const expected = new RegExp(`^([a-f0-9]{64})\\s+\\*?${ASSET.replace('.', '\\.')}$`, 'm').exec(sums)?.[1];
  if (!expected) throw new Error(`${ASSET} is missing from SHA2-256SUMS`);
  const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
  if (fs.existsSync(exe) && sha(fs.readFileSync(exe)) === expected) return console.log(`${ASSET} already up to date`);
  const bin = await get(`${base}/${ASSET}`);
  if (sha(bin) !== expected) throw new Error(`${ASSET} checksum mismatch — refusing to bundle it`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(exe, bin, { mode: 0o755 });
  console.log(`${ASSET} → ${path.basename(exe)} ${(bin.length / 1e6).toFixed(1)} MB, sha256 verified`);
})().catch((e) => { console.error(`fetch-ytdlp: ${e.message}`); process.exit(1); });
