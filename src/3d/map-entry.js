// スマホの全体マップの入口：window.JGMap（esbuild で public/dist/map2d.js にまとめる。THREE は含まない）
import { create } from './phoneMap.js';
import { buildLayout } from './layout.js';

window.JGMap = { create, buildLayout };
