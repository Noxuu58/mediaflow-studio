// Puts ffprobe in vendor/ (bundled into the app by electron-builder, used by the tests), for the OS it runs on.
//   Windows: the FFmpeg 6.1.1 "essentials" build by gyan.dev — the exact build ffmpeg-static ships
//            (its ffmpeg.exe is byte-identical to node_modules/ffmpeg-static/ffmpeg.exe).
//   macOS / Linux: the ffprobe published in the same ffmpeg-static release (b6.1.1) as the ffmpeg it installs.
// Every hash is pinned: a changed upstream file is refused.
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const WIN = {
  url: 'https://github.com/GyanD/codexffmpeg/releases/download/6.1.1/ffmpeg-6.1.1-essentials_build.zip',
  zipSha256: '742e32fc9f92681f9f254b925e1b613fdd8074ba40749d4879aefdb009b94cc5',
  sha256: '3a7e2dc003dc2cd1472827e4c7c4f056ae1ae0ae7c5bbc580c99b49827351ba4',
  inner: 'ffmpeg-6.1.1-essentials_build/bin/ffprobe.exe',
};
const STATIC = 'https://github.com/eugeneware/ffmpeg-static/releases/download/b6.1.1';
const UNIX = { // sha256 as published by GitHub for each release asset
  'darwin-arm64': 'bb2db6f5d8cef919da12fbf592119a987202a8c060a886f3cab091f9cab90b64',
  'darwin-x64': 'fa3add0ce901f7241abe0dfc0155d958fc834aca3f8ce61f87cc712ae669c1e0',
  'linux-arm64': 'd17ae9b4c297d48e2521ba14e417bb0537c6ff77c584cdbcd6bb0d8d0307a2e8',
  'linux-x64': '4f231a1960d83e403d08f7971e271707bec278a9ae18e21b8b5b03186668450d',
};
const win = process.platform === 'win32';
const out = path.join(__dirname, '..', 'vendor', win ? 'ffprobe.exe' : 'ffprobe');
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

async function get(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

(async () => {
  const target = `${process.platform}-${process.arch}`;
  const expected = win ? WIN.sha256 : UNIX[target];
  if (!expected) throw new Error(`no ffprobe build for ${target}`);
  if (fs.existsSync(out) && sha(fs.readFileSync(out)) === expected) return console.log(`${path.basename(out)} already present`);
  let bin;
  if (win) {
    const zip = await get(WIN.url);
    if (sha(zip) !== WIN.zipSha256) throw new Error('FFmpeg zip checksum mismatch — refusing to use it');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ffprobe-'));
    try {
      fs.writeFileSync(path.join(tmp, 'ff.zip'), zip);
      execFileSync('tar', ['-xf', path.join(tmp, 'ff.zip'), '-C', tmp, WIN.inner]); // bsdtar ships with Windows 10+
      bin = fs.readFileSync(path.join(tmp, WIN.inner));
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  } else {
    bin = await get(`${STATIC}/ffprobe-${target}`);
  }
  if (sha(bin) !== expected) throw new Error(`${path.basename(out)} checksum mismatch — refusing to bundle it`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, bin, { mode: 0o755 });
  console.log(`${path.basename(out)} (${target}) ${(bin.length / 1e6).toFixed(1)} MB, sha256 verified`);
})().catch((e) => { console.error(`fetch-ffprobe: ${e.message}`); process.exit(1); });
