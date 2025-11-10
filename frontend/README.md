# GuitarLite Frontend

Vite + React 单页应用，内置以下组件：

- `JianpuView`：根据 `SONG_LIBRARY` 渲染可切换的简谱 SVG、调性与难度标签。
- `FingeringView`：展示曲目所需指型的 SVG 与练习要点。
- `Metronome`：基于 Web Audio API 的节拍器，支持滑杆和数值输入。
- `Recorder`：封装 `MediaRecorder`，支持录音、播放、下载与弃用。

## Scripts

```bash
npm install       # 安装依赖
npm run dev       # 本地开发服务器 (http://localhost:5173)
npm run build     # 产出 dist/，供 FastAPI 或 Docker 托管
npm run preview   # 预览生产构建
```

## 自定义

1. 在 `src/data/songs.ts` 中新增曲目与指型；
2. 替换 `src/assets` 下的 SVG（或改用 Canvas/图表）；
3. 需要更复杂的状态管理时，可在 `App.tsx` 中接入 Zustand/Recoil 等方案。
