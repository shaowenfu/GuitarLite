# MVP 产品（简洁可上线版）

目标：**避免过度设计，专注于最核心的练习体验**。

## ✅ 功能范围（MVP阶段）

只实现三个操作：

1. 显示歌曲简谱（SVG图片）
2. 调整节拍并练习（节拍器）
3. 录音并播放录音结果

---

## ⚙️ 技术架构

* **前端**：React（Vite + React + TypeScript，可简化为JS版本）
* **后端**：FastAPI（仅提供静态文件与简单接口）
* **部署方式**：Docker Compose 启动，前后端一体运行

---

## 🎨 前端界面设计

四个核心区域：

### 1️⃣ 核心简谱区（SVG图片）

* 默认展示《生日快乐》的简谱SVG。
* 后续可以替换为其他歌曲或通过接口获取。
* 响应式设计，保持宽度自适应。

### 2️⃣ 小指型展示图（SVG图片）

* 静态展示当前指型（例如“mi指型”）。
* 先使用一张示意SVG图片；后续可替换为动态渲染。

### 3️⃣ 节拍器

* 页面右下角一个节拍器图标。
* 点击弹出调节面板，可设置BPM（20–240）。
* 内部使用Web Audio API实现click音与视觉闪烁。

### 4️⃣ 录音按钮

* 使用MediaRecorder API实现录音。
* 显示录音时长与“播放/下载”按钮。
* 录音结果仅保存在本地，不上传服务器。

---

## 🧩 前端项目结构（简化版）

```
frontend/
├─ src/
│  ├─ App.jsx                # 主界面
│  ├─ components/
│  │   ├─ JianpuView.jsx     # 简谱显示区
│  │   ├─ FingeringView.jsx  # 指型区
│  │   ├─ Metronome.jsx      # 节拍器
│  │   └─ Recorder.jsx       # 录音组件
│  ├─ assets/                # SVG 静态资源
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

核心逻辑全部放在前端实现，后端仅提供静态资源支持。

---

## 🚀 后端设计（FastAPI）

### 项目结构

```
backend/
├─ main.py
├─ requirements.txt
└─ Dockerfile
```

### main.py

```python
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import os

app = FastAPI()

# 前端打包文件路径（React build 后静态文件）
frontend_path = os.path.join(os.path.dirname(__file__), "../frontend/dist")
app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
```

### requirements.txt

```
fastapi==0.115.0
uvicorn==0.30.1
```

### Dockerfile（后端）

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY backend/ ./
RUN pip install --no-cache-dir -r requirements.txt
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 🐳 Docker Compose 整合

```yaml
version: '3'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./frontend/dist:/app/frontend/dist
    depends_on:
      - frontend

  frontend:
    build: ./frontend
    command: ["npm", "run", "build"]
    volumes:
      - ./frontend:/frontend
```

---

## ⚡ 运行方式

```bash
# 1. 构建前后端镜像
docker-compose build

# 2. 启动服务
docker-compose up

# 3. 浏览器访问
http://localhost:8000
```

---

## ✅ MVP 完成标准

* [x] 启动即显示简谱SVG
* [x] 节拍器可点按控制速度
* [x] 可录音、播放与下载

快速上线后，可立即开始第二轮迭代（添加指法分析、节奏评估等）。
