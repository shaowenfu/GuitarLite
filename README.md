# GuitarLite

GuitarLite 是一个面向吉他初学者的「三步练习」工具：看谱 → 调节节拍 →
录音复盘。后端使用 FastAPI 提供健康检查与静态托管，前端基于 Vite + React
实现节拍器与录音功能，并已提供可直接上线部署的 Docker 方案。

## 功能总览

- **简谱区**：内置多首示例曲目，可切换曲目并自动带出推荐 BPM。
- **指型提示**：针对每首曲目展示对应指型 SVG 与练习提示。
- **节拍器**：Web Audio API 生成提示音，支持范围 20–240 BPM、手动输入与一键回到默认 BPM。
- **录音面板**：MediaRecorder API 录音、显示时长、试听、下载与丢弃。

## 项目布局

```
.
├── backend/            # 部署入口 (ASGI + Dockerfile)
├── frontend/           # React/Vite 前端
├── src/guitarlite/     # FastAPI 应用源码
├── devlop_docs/        # MVP 需求说明
└── docker-compose.yml  # 一键构建/运行
```

## 本地开发

1. 准备 Python 环境并安装依赖：

   ```bash
   python -m venv .venv && source .venv/bin/activate
   pip install -e .[dev]
   ```

2. 启动后端（会尝试托管 `frontend/dist`）：

   ```bash
   python -m guitarlite
   # 可通过 GUITARLITE_RELOAD=1 开启开发模式热重载
   ```

3. 前端热更新开发：

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. 构建前端并回到根目录运行整套栈：

   ```bash
   npm run build          # 在 frontend 目录下
   cd ..
   python -m guitarlite   # 此时会返回编译后的静态资源
   ```

## Docker 部署

内置的多阶段 Dockerfile 会在镜像构建时自动完成前端打包并嵌入 FastAPI 镜像。

```bash
docker compose up --build
# 浏览器访问 http://localhost:8000
```

镜像默认监听 `0.0.0.0:8000`，可通过环境变量 `GUITARLITE_HOST`、`GUITARLITE_PORT`
在 Compose 或 Kubernetes 中覆盖。

---

准备好新增曲目或视觉稿后，可直接在 `frontend/src/data/songs.ts` 扩展曲库，
或为 `src/guitarlite/api/app.py` 添加更多 API。
