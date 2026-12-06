const {spawn, spawnSync} = require('child_process');
const fs = require('fs');
const path = require('path');
const {pathToFileURL} = require('url');

// Resolve Playwright from local node_modules or sibling Motion Canvas project
function loadPlaywright() {
  const candidates = [
    path.join(__dirname, 'node_modules', 'playwright'),
    path.join(__dirname, '..', 'sfm-4.35.0-changelog', 'node_modules', 'playwright'),
  ];
  for (const cand of candidates) {
    if (fs.existsSync(cand)) {
      return require(cand);
    }
  }
  return require('playwright');
}

const {chromium} = loadPlaywright();

const PROJECT_DIR = __dirname;
const CAPTURES_DIR = path.join(PROJECT_DIR, '.captures');
const DELIVERABLE_DIR = path.join(PROJECT_DIR, 'deliverable');
const OVERLAY_HTML = path.join(PROJECT_DIR, 'overlay.html');
const SOURCE_CLIP = path.join(CAPTURES_DIR, 'source-clip.mkv');
const EDGE_PATH =
  process.env.PLAYWRIGHT_BROWSER_PATH ||
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const FPS_NUM = 24000;
const FPS_DEN = 1001;
const FPS = FPS_NUM / FPS_DEN;
const DURATION_SEC = 61.0;
const TOTAL_FRAMES = Math.round(DURATION_SEC * FPS);

function parseArgs(argv) {
  let source = null;
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--source' && argv[i + 1]) {
      source = argv[++i];
    }
  }
  return {source};
}

function probeDurationSec(file) {
  if (!fs.existsSync(file)) return 0;
  const p = spawnSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file],
    {encoding: 'utf8'},
  );
  if (p.status !== 0) return 0;
  return Number.parseFloat(p.stdout.trim()) || 0;
}

function ensureSourceClip(explicitSource) {
  const existingDur = probeDurationSec(SOURCE_CLIP);
  if (existingDur >= DURATION_SEC - 0.25) {
    return;
  }
  if (!explicitSource) {
    throw new Error(
      `Missing or shorter ${SOURCE_CLIP} (${existingDur.toFixed(1)}s < ${DURATION_SEC}s). Pass --source "<path-to-S01E16.mkv>" to extract the ${DURATION_SEC}s clip locally.`,
    );
  }
  fs.mkdirSync(CAPTURES_DIR, {recursive: true});
  console.log(`Extracting ${DURATION_SEC}s 1080p clip from ${explicitSource}...`);
  const res = spawnSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'warning',
      '-y',
      '-ss',
      '00:12:20.000',
      '-i',
      explicitSource,
      '-t',
      String(DURATION_SEC),
      '-map',
      '0:0',
      '-map',
      '0:2',
      '-map',
      '0:1',
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-crf',
      '14',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'pcm_s16le',
      SOURCE_CLIP,
    ],
    {stdio: 'inherit'},
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg source clip extraction failed with exit code ${res.status}`);
  }
}

async function main() {
  const args = parseArgs(process.argv);
  ensureSourceClip(args.source);
  fs.mkdirSync(DELIVERABLE_DIR, {recursive: true});

  const outJpnMp4 = path.join(DELIVERABLE_DIR, 'eidos-home-restore-meme.mp4');
  const outEngMp4 = path.join(DELIVERABLE_DIR, 'eidos-home-restore-meme-en-dub.mp4');
  const outDualMkv = path.join(DELIVERABLE_DIR, 'eidos-home-restore-meme.mkv');

  console.log(`Rendering ${TOTAL_FRAMES} transparent 1080p overlay frames at 23.976 fps...`);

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

  // Stream PNG overlay frames straight into FFmpeg composited over the 1080p source clip
  const ffmpeg = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'warning',
      '-y',
      '-i',
      SOURCE_CLIP,
      '-f',
      'image2pipe',
      '-vcodec',
      'png',
      '-r',
      `${FPS_NUM}/${FPS_DEN}`,
      '-i',
      'pipe:0',
      '-filter_complex',
      '[0:v][1:v]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]',
      '-map',
      '[v]',
      '-map',
      '0:a:0',
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '17',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-ar',
      '48000',
      '-movflags',
      '+faststart',
      outJpnMp4,
    ],
    {stdio: ['pipe', 'inherit', 'inherit']},
  );

  const ffmpegExit = new Promise((resolve, reject) => {
    ffmpeg.on('error', reject);
    ffmpeg.on('close', code => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg composite exited with code ${code}`));
    });
  });

  const startedAt = Date.now();
  try {
    const page = await browser.newPage({
      viewport: {width: 1920, height: 1080},
    });
    await page.goto(pathToFileURL(OVERLAY_HTML).href, {waitUntil: 'load'});

    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const t = f / FPS;
      await page.evaluate(ts => window.renderAt(ts), t);
      const png = await page.screenshot({
        type: 'png',
        omitBackground: true,
        animations: 'disabled',
      });
      if (!ffmpeg.stdin.write(png)) {
        await new Promise(resolve => ffmpeg.stdin.once('drain', resolve));
      }
      if (f > 0 && f % 180 === 0) {
        const elapsed = ((Date.now() - startedAt) / 1000).toFixed(1);
        console.log(`  rendered ${f}/${TOTAL_FRAMES} frames (${elapsed}s)...`);
      }
    }
    ffmpeg.stdin.end();
  } finally {
    await browser.close();
  }

  await ffmpegExit;
  console.log(`Rendered Japanese-audio master: ${outJpnMp4}`);

  // Fast 1-second mux for English-dub MP4 (stream-copied video, zero quality loss)
  const engMux = spawnSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'warning',
      '-y',
      '-i',
      outJpnMp4,
      '-i',
      SOURCE_CLIP,
      '-map',
      '0:v:0',
      '-map',
      '1:a:1',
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
      outEngMp4,
    ],
    {stdio: 'inherit'},
  );
  if (engMux.status !== 0) {
    throw new Error(`English dub mux failed with code ${engMux.status}`);
  }
  console.log(`Muxed English-dub MP4: ${outEngMp4}`);

  // Dual-audio MKV (Japanese default + English dub alternate)
  const mkvMux = spawnSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'warning',
      '-y',
      '-i',
      outJpnMp4,
      '-i',
      outEngMp4,
      '-map',
      '0:v:0',
      '-map',
      '0:a:0',
      '-map',
      '1:a:0',
      '-c',
      'copy',
      '-metadata:s:a:0',
      'language=jpn',
      '-metadata:s:a:0',
      'title=Japanese (Original)',
      '-disposition:a:0',
      'default',
      '-metadata:s:a:1',
      'language=eng',
      '-metadata:s:a:1',
      'title=English Dub',
      '-disposition:a:1',
      '0',
      outDualMkv,
    ],
    {stdio: 'inherit'},
  );
  if (mkvMux.status !== 0) {
    throw new Error(`Dual-audio MKV mux failed with code ${mkvMux.status}`);
  }
  console.log(`Muxed Dual-Audio MKV: ${outDualMkv}`);

  // Generate verification contact sheet of the rendered meme!
  const sheetPath = path.join(CAPTURES_DIR, 'rendered-review-sheet.jpg');
  spawnSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      outJpnMp4,
      '-vf',
      'fps=1/3,scale=640:-1,tile=4x6',
      '-frames:v',
      '1',
      sheetPath,
    ],
    {stdio: 'inherit'},
  );

  // Probe final MP4
  const probe = spawnSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels:format=duration,size',
      '-of',
      'json',
      outJpnMp4,
    ],
    {encoding: 'utf8'},
  );
  console.log('Validated deliverable:\n' + probe.stdout.trim());
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
