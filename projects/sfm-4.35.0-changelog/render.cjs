const {chromium} = require('playwright');
const {spawn, spawnSync} = require('child_process');
const fs = require('fs');
const http = require('http');
const path = require('path');

const PROJECT_DIR = __dirname;
const PRODUCTION_DIR = path.join(PROJECT_DIR, 'production');
const DELIVERABLE_DIR = path.join(PROJECT_DIR, 'deliverable');
const VITE_BIN = path.join(PROJECT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
const PORT = 9043;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const EDGE_PATH =
  process.env.PLAYWRIGHT_BROWSER_PATH ||
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

function waitForServer(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  return new Promise((resolve, reject) => {
    const attempt = () => {
      if (Date.now() > deadline) {
        reject(new Error(`Timed out waiting for Vite server at ${url}`));
        return;
      }
      const req = http.get(url, res => {
        res.resume();
        if (res.statusCode && res.statusCode < 500) {
          resolve();
        } else {
          setTimeout(attempt, 250);
        }
      });
      req.on('error', () => setTimeout(attempt, 250));
      req.setTimeout(1000, () => {
        req.destroy();
        setTimeout(attempt, 250);
      });
    };
    attempt();
  });
}

async function main() {
  fs.mkdirSync(DELIVERABLE_DIR, {recursive: true});

  console.log('Starting local Vite server...');
  const vite = spawn(
    process.execPath,
    [VITE_BIN, PRODUCTION_DIR, '--config', path.join(PRODUCTION_DIR, 'vite.config.mjs')],
    {
      cwd: PROJECT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    },
  );

  let viteStderr = '';
  vite.stdout.on('data', chunk => process.stdout.write(`[vite] ${chunk}`));
  vite.stderr.on('data', chunk => {
    viteStderr += chunk.toString();
    process.stderr.write(`[vite:err] ${chunk}`);
  });

  try {
    await waitForServer(`${BASE_URL}/render.html`, 30000);
    console.log(`Vite server ready at ${BASE_URL}`);

    const browser = await chromium.launch({
      executablePath: EDGE_PATH,
      headless: true,
      args: [
        '--disable-gpu-sandbox',
        '--no-first-run',
        '--no-default-browser-check',
        '--font-render-hinting=none',
      ],
    });

    try {
      const page = await browser.newPage({
        viewport: {width: 1920, height: 1080},
      });
      const errors = [];
      page.on('pageerror', err => {
        errors.push(`pageerror: ${String(err)}`);
        console.error('[pageerror]', err);
      });
      page.on('console', msg => {
        if (msg.type() === 'error') {
          errors.push(`console.error: ${msg.text()}`);
          console.error('[console.error]', msg.text());
        }
      });

      await page.goto(`${BASE_URL}/render.html`, {waitUntil: 'domcontentloaded'});
      await page.waitForFunction(() => Boolean(window.ready), null, {timeout: 60000});

      console.log('Starting Motion Canvas render...');
      const renderPromise = page.evaluate(() => window.run());

      let lastReportedFrame = -1;
      const pollTimer = setInterval(async () => {
        try {
          const frame = await page.evaluate(() => window.frame ?? -1);
          if (frame >= 0 && frame - lastReportedFrame >= 90) {
            lastReportedFrame = frame;
            console.log(`  rendered frame ${frame}...`);
          }
        } catch {
          // Page may have finished or closed.
        }
      }, 1500);

      try {
        await renderPromise;
        await page.waitForFunction(() => Boolean(window.done), null, {timeout: 600000});
      } finally {
        clearInterval(pollTimer);
      }

      const result = await page.evaluate(() => ({
        result: window.result,
        frame: window.frame,
        logs: window.logs,
      }));
      fs.writeFileSync(
        path.join(DELIVERABLE_DIR, 'render-result.json'),
        JSON.stringify({...result, errors}, null, 2),
      );
      if (result.result !== 0 || errors.length > 0) {
        throw new Error(
          `Motion Canvas render failed: code=${result.result}, errors=${errors.length}`,
        );
      }
      console.log(`Motion Canvas export succeeded (${result.frame} frames)!`);
    } finally {
      await browser.close();
    }
  } finally {
    vite.kill();
    if (viteStderr.includes('EADDRINUSE')) {
      console.error('Port already in use:', PORT);
    }
  }

  const rawMp4 = path.join(DELIVERABLE_DIR, 'sfm-4.35.0-changelog.mp4');
  const silentMp4 = path.join(DELIVERABLE_DIR, 'video-silent.mp4');
  const finalMkv = path.join(DELIVERABLE_DIR, 'sfm-4.35.0-changelog.mkv');
  const previewMp4 = path.join(DELIVERABLE_DIR, 'preview.mp4');
  const audioDir = path.join(PROJECT_DIR, '.captures', 'audio');

  if (!fs.existsSync(rawMp4)) {
    throw new Error(`Expected Motion Canvas output missing: ${rawMp4}`);
  }

  console.log('Transcoding publication-grade H.264 CRF 18 silent master...');
  const encodeArgs = [
    '-y',
    '-loglevel',
    'warning',
    '-i',
    rawMp4,
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    '18',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    silentMp4,
  ];
  const encode = spawnSync('ffmpeg', encodeArgs, {stdio: 'inherit'});
  if (encode.status !== 0) {
    throw new Error(`ffmpeg silent master transcode failed with status ${encode.status}`);
  }

  const audioCandidates = [
    {id: 'glados-p2', wav: path.join(audioDir, 'glados-p2_mixed.wav'), out: path.join(DELIVERABLE_DIR, 'candidate-glados-p2.mp4')},
    {id: 'glados-p2-chill', wav: path.join(audioDir, 'glados-p2-chill_mixed.wav'), out: path.join(DELIVERABLE_DIR, 'candidate-glados-p2-chill.mp4')},
    {id: 'glados-p1', wav: path.join(audioDir, 'glados-p1_mixed.wav'), out: path.join(DELIVERABLE_DIR, 'candidate-glados-p1.mp4')},
    {id: 'narrator-mark', wav: path.join(audioDir, 'narrator-mark_mixed.wav'), out: path.join(DELIVERABLE_DIR, 'candidate-narrator-mark.mp4')},
    {id: 'narrator-zira', wav: path.join(audioDir, 'narrator-zira_mixed.wav'), out: path.join(DELIVERABLE_DIR, 'candidate-narrator-zira.mp4')},
  ];

  let leadDeliverable = silentMp4;
  for (const cand of audioCandidates) {
    if (!fs.existsSync(cand.wav)) {
      console.log(`Skipping audio candidate ${cand.id} (missing ${cand.wav})`);
      continue;
    }
    console.log(`Muxing audio candidate: ${cand.id} -> ${path.basename(cand.out)}`);
    const mux = spawnSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'warning',
        '-i',
        silentMp4,
        '-i',
        cand.wav,
        '-map',
        '0:v:0',
        '-map',
        '1:a:0',
        '-c:v',
        'copy',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-ar',
        '48000',
        '-shortest',
        '-movflags',
        '+faststart',
        cand.out,
      ],
      {stdio: 'inherit'},
    );
    if (mux.status !== 0) {
      throw new Error(`ffmpeg mux failed for ${cand.id} with status ${mux.status}`);
    }
    if (cand.id === 'glados-p2') {
      leadDeliverable = cand.out;
    }
  }

  fs.copyFileSync(leadDeliverable, previewMp4);

  const remux = spawnSync(
    'ffmpeg',
    ['-y', '-loglevel', 'warning', '-i', previewMp4, '-c', 'copy', finalMkv],
    {stdio: 'inherit'},
  );
  if (remux.status !== 0) {
    throw new Error(`ffmpeg output.mkv remux failed with status ${remux.status}`);
  }

  const probe = spawnSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels,nb_frames:format=duration,size',
      '-of',
      'json',
      previewMp4,
    ],
    {encoding: 'utf8'},
  );
  if (probe.status !== 0) {
    throw new Error(`ffprobe validation failed with status ${probe.status}`);
  }
  console.log('Validated deliverable:\n' + probe.stdout.trim());
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
