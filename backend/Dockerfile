FROM node:20-alpine AS frontend_builder
WORKDIR /frontend
COPY frontend/package*.json ./
COPY frontend/tsconfig*.json ./
COPY frontend/vite.config.ts ./
COPY frontend/index.html ./
COPY frontend/src ./src
RUN npm install && npm run build

FROM python:3.11-slim AS runtime
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
WORKDIR /app

COPY pyproject.toml README.md ./
COPY src ./src

RUN pip install --no-cache-dir .

COPY backend ./backend
COPY --from=frontend_builder /frontend/dist ./frontend/dist

EXPOSE 8000
CMD ["python", "-m", "guitarlite"]
