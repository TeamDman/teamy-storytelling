import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const deliverableDir = path.resolve(__dirname, '../deliverable');

export default defineConfig({
  plugins: [
    motionCanvas.default({
      project: './project.ts',
      output: deliverableDir,
    }),
    ffmpeg.default(),
  ],
  server: {
    host: '127.0.0.1',
    port: 9043,
    strictPort: true,
    fs: {
      allow: ['..'],
    },
  },
});
