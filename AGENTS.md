# Repository Guidelines

## Project Structure & Module Organization
GuitarLite is a Python-first codebase; keep all importable code under `src/guitarlite/` using the src-layout so tooling like pytest and ruff resolve modules consistently. Feature-specific folders (e.g., `src/guitarlite/scales`, `src/guitarlite/fretboard`) should expose a concise `__init__.py` to avoid tangled imports. Place reusable assets such as sample tunings or MIDI fixtures in `assets/`, and confine experimental notebooks to `notebooks/` so they remain optional. Integration or contract tests live under `tests/` and should mirror the package tree (`tests/scales/test_intervals.py` for `src/guitarlite/scales/intervals.py`).

## Build, Test, and Development Commands
- `python -m venv .venv && source .venv/bin/activate` – create/enter an isolated env; commit only config, never the `.venv/` directory.
- `pip install -e .[dev]` – install GuitarLite plus lint/test extras defined in `pyproject.toml`.
- `python -m guitarlite` – run the CLI entry point while developing; prefer module invocation over calling files directly.
- `pytest` – execute the full suite; combine with `pytest tests/scales -x` when iterating on a feature.

## Coding Style & Naming Conventions
Use Black-compatible 4-space indentation, limit lines to 100 chars, and favor explicit imports over `*`. Modules, packages, and files are snake_case; classes are PascalCase; constants are UPPER_SNAKE. Keep public APIs typed; run `ruff check src tests` before pushing to enforce lint rules and import sorting. Docstrings follow Google style and explain instrument-specific context (tunings, scale systems, etc.).

## Testing Guidelines
Write Pytest tests alongside the code they cover; name files `test_<module>.py` and functions `test_<behavior>`. Include at least one regression test per bug fix and target >90% coverage for core music-theory utilities (see `.coveragerc` once added). Use `pytest --cov=guitarlite --cov-report=term-missing` before opening a PR.

## Commit & Pull Request Guidelines
Craft concise, imperative subjects such as `feat: add pentatonic parser`; wrap body text at 72 chars and mention relevant issue IDs. Each PR should describe motivation, implementation notes, test evidence (`pytest` output, screenshots for UI work), and indicate any follow-up tasks. Small, reviewable PRs (<400 LOC) keep the maintainers loop tight.

## Security & Configuration Tips
Never commit secrets or `.env` files; reference settings via `config.example.env` when needed. Validate third-party tunings or MIDI data before ingestion, and document any new environment variables in `README.md`.
