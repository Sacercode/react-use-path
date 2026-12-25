# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.3] - 2026-12-25

### Fixed
- The package can be loaded by Node (SSR): the CommonJS build is now `dist/index.cjs`, and `exports` gives the ES build to `import`
- Removed `types`, which pointed to a file that does not exist

### Changed
- `onMove` is called while rendering instead of in an effect
- The `publish` script is now `release`: npm runs a script named `publish` by itself after publishing

## [1.0.2] - 2025-07-21

### Changed
- Migrated repository from GitLab to GitHub
- Updated package name from `use-path` to `react-use-path`
- Updated repository URL to https://github.com/Sacercode/react-use-path.git
- Updated README.md with new installation instructions
- Added author information in package.json

### Added
- This CHANGELOG.md file to track changes

## [1.0.1] - Previous releases
- Initial implementation of usePath hook
- Basic navigation functionality
- Support for relative and absolute paths
- Unit tests with vitest
- Example application
