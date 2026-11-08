# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working in this repository.

## Repository status

This repository is currently empty. It contains no source files, no package manifest, and no build configuration — only a `.openclaude/settings.local.json` (which sets `prefersReducedMotion: true`). There is no README and no git history yet.

## Project intent

The directory name `minis-skills` suggests this is intended to hold a collection of small, self-contained "skills" — likely reusable OpenClaude skills (prompt templates, scripts, or tool integrations). Until the codebase is scaffolded, there is nothing to build, lint, or test.

## When work begins

Once files are added, the following should be filled in here (discovered from the actual project state, not assumed):

- The language/runtime and how to install dependencies (`npm install`, `pip install`, etc.).
- Build, lint, and test commands, including how to run a single test.
- The high-level architecture: how individual "skills" are organized, registered, and invoked (e.g., a skills directory, a registry/manifest, and the harness that loads them).

Until then, treat the project as a blank slate: ask what is being built before scaffolding or making assumptions about structure.