# CLAUDE.md

## Project Overview

This repository is an experiment to explore whether instructions files for Claude Code and GitHub Copilot code review can be shared in a common format.

## Tech Stack

- **Runtime**: Node.js 24 (managed via mise)
- **Language**: TypeScript (ESM)
- **Package Manager**: npm

Node.js 24 can execute `.ts` files directly, so `tsc` and `tsconfig.json` are not needed.

## Commands

- **Run tests**: `node --test tests/**/*.test.ts`

## Project Structure

- `src/` - Source files (`.ts`)
- `tests/` - Test files (`.test.ts`)
- `mise.toml` - Node.js version management
- `package.json` - Project configuration
