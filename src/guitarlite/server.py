"""Runtime helpers for launching the GuitarLite API server."""

from __future__ import annotations

import os
from typing import Any

import uvicorn


def _bool_env(var_name: str, default: str = "false") -> bool:
    """Parse boolean-ish env vars."""
    value = os.getenv(var_name, default).strip().lower()
    return value in {"1", "true", "yes", "on"}


def main() -> None:
    """Entrypoint for `python -m guitarlite` or `guitarlite` script."""
    host = os.getenv("GUITARLITE_HOST", "0.0.0.0")
    port = int(os.getenv("GUITARLITE_PORT", "8000"))
    reload_server = _bool_env("GUITARLITE_RELOAD")

    uvicorn.run(
        "guitarlite.api.app:app",
        host=host,
        port=port,
        reload=reload_server,
        log_level=os.getenv("GUITARLITE_LOG_LEVEL", "info"),
    )


if __name__ == "__main__":  # pragma: no cover - defensive
    main()
