"""FastAPI application for GuitarLite."""

from __future__ import annotations

import os
from pathlib import Path
from typing import Iterable

from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles


def _discover_frontend_dist() -> Path | None:
    """Return the first existing frontend bundle directory."""
    candidates: list[Path] = []
    env_path = os.getenv("GUITARLITE_FRONTEND_DIST")
    if env_path:
        candidates.append(Path(env_path))

    current_file = Path(__file__).resolve()
    package_root = current_file.parents[1]
    # Typical editable install: repo/src/guitarlite/...
    candidates.append(package_root.parent / "frontend" / "dist")
    candidates.append(package_root.parent.parent / "frontend" / "dist")
    # Docker image defaults to /app/frontend/dist
    candidates.append(Path("/app/frontend/dist"))

    for candidate in _dedupe_paths(candidates):
        if candidate.exists():
            return candidate
    return None


def _dedupe_paths(paths: Iterable[Path]) -> list[Path]:
    seen: set[Path] = set()
    ordered: list[Path] = []
    for path in paths:
        try:
            resolved = path.resolve()
        except OSError:
            continue
        if resolved in seen:
            continue
        seen.add(resolved)
        ordered.append(resolved)
    return ordered


FRONTEND_DIST = _discover_frontend_dist()


def create_app() -> FastAPI:
    """Build and configure the FastAPI application."""
    application = FastAPI(title="GuitarLite", version="0.1.0")

    if FRONTEND_DIST:
        application.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")

    @application.get("/api/health", tags=["system"])
    async def health_check() -> dict[str, str]:
        """Simple liveness probe for orchestrators."""
        return {"status": "ok"}

    if not FRONTEND_DIST:
        @application.get("/", include_in_schema=False)
        async def frontend_placeholder() -> JSONResponse:  # pragma: no cover - trivial wiring
            """Inform callers that the UI bundle is missing."""
            return JSONResponse(
                status_code=200,
                content={
                    "message": "Frontend bundle not built yet. Run `npm run build` in frontend/",
                },
            )

    return application


app = create_app()
