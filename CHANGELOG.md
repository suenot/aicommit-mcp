# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2026-12-16

### Security
- `npm audit` goes from 22 known vulnerabilities (4 high) to none. The high ones were in nodemon, semver, simple-update-notifier and zod 3.

### Changed
- The MCP SDK is now `^1.32.2` and zod is `^4.6.7`.
- Node.js 18 or newer is required, because the current MCP SDK needs it. The Docker images use `node:24-alpine`.
- The server reports its real package version to MCP clients instead of a fixed `0.1.0`.
- `npm run dev` uses `node --watch`.

### Removed
- jest and nodemon. The project has no dev dependencies now.

### Fixed
- The test suite mocked a package that does not exist, so it never ran. It now starts the server over stdio with the MCP client and checks the tools and their parameters (`npm test`, built on `node:test`).

### Added
- CI runs the tests and `npm audit` on Node 18, 22 and 24.

## [0.1.3] - 2025-05-10

First public releases (0.1.0 to 0.1.3 were published the same day).

### Added
- MCP server with four tools: `generate_commit_message`, `execute_aicommit`, `get_git_status` and `list_aicommit_providers`.
- Two packages: `@suenot/aicommit-mcp` (uses an installed aicommit) and `@suenot/aicommit-mcp-bundled` (installs aicommit itself).
- Docker images and Smithery configs for both packages.
- A setup script for Claude Desktop.

### Fixed
- `maxTokens` in the Smithery configs is a number.

[Unreleased]: https://github.com/suenot/aicommit-mcp/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/suenot/aicommit-mcp/releases/tag/v0.2.0
