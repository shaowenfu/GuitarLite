"""Allow `python -m guitarlite` to run the server."""

from .server import main

if __name__ == "__main__":  # pragma: no cover - entry plumbing
    main()
