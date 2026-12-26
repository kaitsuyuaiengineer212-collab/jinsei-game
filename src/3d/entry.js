// ブラウザ用の入口：window.K3D に公開する（esbuild で public/dist/board3d.js にまとめる）
import { BoardView3D, webglAvailable } from './boardView3D.js';
import { MiniMap } from './minimap.js';
import { createHousePreview } from './housePreview.js';
import { buildLayout } from './layout.js';

window.K3D = { BoardView3D, MiniMap, buildLayout, webglAvailable, createHousePreview };
