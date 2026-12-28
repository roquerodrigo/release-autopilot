# Changelog

## [1.7.1](https://github.com/roquerodrigo/release-autopilot/compare/v1.7.0...v1.7.1) (2026-12-28)

### Improvements

- Updated `@anthropic-ai/sdk` to 1.23.0. ([#62](https://github.com/roquerodrigo/release-autopilot/pull/62))
- Updated `release-please` to 17.13.1. ([#62](https://github.com/roquerodrigo/release-autopilot/pull/62))

## [1.7.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.6.2...v1.7.0) (2026-12-25)

Release notes now use a newer Sonnet model at high effort by default and no longer include filler text.

### Improvements

- Release notes are now written by the claude-sonnet-5-6 model by default; projects that set model in their configuration are unaffected. ([#59](https://github.com/roquerodrigo/release-autopilot/pull/59))
- Release notes are now written at high effort by default; projects that set effort in their configuration are unaffected. ([#61](https://github.com/roquerodrigo/release-autopilot/pull/61))

### Bug fixes

- Filler text such as a lone x no longer appears in release notes, as text with no words is now treated as empty. ([#59](https://github.com/roquerodrigo/release-autopilot/pull/59))

## [1.6.2](https://github.com/roquerodrigo/release-autopilot/compare/v1.6.1...v1.6.2) (2026-12-22)

### Improvements

- Updated bundled dependencies: `@anthropic-ai/sdk` to 1.21.0 and release-please to 17.12.1. ([#50](https://github.com/roquerodrigo/release-autopilot/pull/50), [#54](https://github.com/roquerodrigo/release-autopilot/pull/54), [#55](https://github.com/roquerodrigo/release-autopilot/pull/55), [#58](https://github.com/roquerodrigo/release-autopilot/pull/58))

### Bug fixes

- A hacs.json or package.json that contains null now fails with a clearer error message. ([#57](https://github.com/roquerodrigo/release-autopilot/pull/57))

## [1.6.1](https://github.com/roquerodrigo/release-autopilot/compare/v1.6.0...v1.6.1) (2026-11-30)

### Improvements

- Updated the bundled `@anthropic-ai/sdk` dependency to version 1.12.0. ([#44](https://github.com/roquerodrigo/release-autopilot/pull/44))

## [1.6.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.5.4...v1.6.0) (2026-11-26)

### New features

- New `force` input for the action and reusable workflow, plus a `--force` command line option and a `force` library option, open the release pull request even when nothing in the commits matters to users. ([#41](https://github.com/roquerodrigo/release-autopilot/pull/41))
- A forced release pull request stays forced on later runs until it is merged or closed, and its notes always include at least one entry, which states that the release brings internal maintenance when nothing else applies. ([#41](https://github.com/roquerodrigo/release-autopilot/pull/41))

## [1.5.4](https://github.com/roquerodrigo/release-autopilot/compare/v1.5.3...v1.5.4) (2026-11-17)

### Bug fixes

- Release notes no longer list adjustments to a feature introduced in the same release as separate changes or fixes; the feature is now described once, as it ships. ([#36](https://github.com/roquerodrigo/release-autopilot/pull/36))
- Commits are now handed over to the notes oldest first in releases, matching the preview, so the notes stay consistent between the two. ([#36](https://github.com/roquerodrigo/release-autopilot/pull/36))

## [1.5.3](https://github.com/roquerodrigo/release-autopilot/compare/v1.5.2...v1.5.3) (2026-11-17)

### Improvements

- Updated the Anthropic SDK dependency to version 1.8.0. ([#31](https://github.com/roquerodrigo/release-autopilot/pull/31))

### Bug fixes

- Release notes for projects whose product is development, CI or release tooling no longer drop changes to what they ship, so those changes now produce notes and a release. ([#34](https://github.com/roquerodrigo/release-autopilot/pull/34))
- Release notes now describe a feature introduced in a release once, in its final state, instead of listing later adjustments within the same release as separate changes or fixes. ([#33](https://github.com/roquerodrigo/release-autopilot/pull/33))

## [1.5.2](https://github.com/roquerodrigo/release-autopilot/compare/v1.5.1...v1.5.2) (2026-11-15)

### Improvements

- The log now shows every answer of the model, including unfinished ones, so a rejected note can be traced to the exact text. ([#27](https://github.com/roquerodrigo/release-autopilot/pull/27))

### Bug fixes

- A run no longer fails at once when the model returns notes that fail validation; the notes are written again up to three times, and each rejection is logged as a warning. ([#27](https://github.com/roquerodrigo/release-autopilot/pull/27))

## [1.5.1](https://github.com/roquerodrigo/release-autopilot/compare/v1.5.0...v1.5.1) (2026-11-15)

### Bug fixes

- Release notes that mention a URL scheme such as `http://` as inline code are no longer rejected as containing a link, which made the release fail. ([#24](https://github.com/roquerodrigo/release-autopilot/pull/24))

## [1.5.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.4.0...v1.5.0) (2026-11-14)

### Improvements

- The default model that writes the notes is now claude-sonnet-5-5 instead of claude-haiku-5-5; projects setting model in their configuration are unaffected. ([#22](https://github.com/roquerodrigo/release-autopilot/pull/22))

## [1.4.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.3.0...v1.4.0) (2026-11-03)

Release Autopilot is now published on npm with a command line and a library, so releases can run outside GitHub Actions.

### New features

- The release can now run outside GitHub Actions through the release-autopilot npm package and its npx command, which prints its outcome as JSON. ([#16](https://github.com/roquerodrigo/release-autopilot/pull/16))
- The package also exports a ReleaseAutopilot class, so the release can be run from code with the same behaviour as the action. ([#16](https://github.com/roquerodrigo/release-autopilot/pull/16))

## [1.3.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.2.0...v1.3.0) (2026-11-03)

Release notes can now be written in any language tag, with regional variants of English using the built-in English texts.

### New features

- The `language` option accepts any language tag, such as `es` or `en-GB`, and a language without built-in texts declares its section titles and support text. ([#14](https://github.com/roquerodrigo/release-autopilot/pull/14))
- Language tags are accepted in any letter case, so `PT-br` and `pt-BR` give the same notes. ([#14](https://github.com/roquerodrigo/release-autopilot/pull/14))

### Improvements

- Regional English variants such as `en-GB` and `en-US` now use the built-in English texts. ([#14](https://github.com/roquerodrigo/release-autopilot/pull/14))
- Notes for a HACS project are written in the language of its declared countries when they share one built-in language, and in English otherwise. ([#14](https://github.com/roquerodrigo/release-autopilot/pull/14))

## [1.2.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.1.2...v1.2.0) (2026-11-03)

### Improvements

- Updates to dependencies that reach those who install the project now open a release on their own, since they may close a vulnerability. ([#12](https://github.com/roquerodrigo/release-autopilot/pull/12))

## [1.1.2](https://github.com/roquerodrigo/release-autopilot/compare/v1.1.1...v1.1.2) (2026-11-03)

### New features

- A latest tag now follows every release, including those with a new major version, so it always points at the newest version. ([#9](https://github.com/roquerodrigo/release-autopilot/pull/9))

### Bug fixes

- Release notes that name a reference such as latest no longer block the release with an error about a mention. ([#10](https://github.com/roquerodrigo/release-autopilot/pull/10))

## [1.1.1](https://github.com/roquerodrigo/release-autopilot/compare/v1.1.0...v1.1.1) (2026-11-03)

### Improvements

- A major version tag such as v1 now follows each release, so users can track it and receive only released changes. ([#7](https://github.com/roquerodrigo/release-autopilot/pull/7))

## [1.1.0](https://github.com/roquerodrigo/release-autopilot/compare/v1.0.0...v1.1.0) (2026-11-03)

### Improvements

- The action's log now explains each run: the next version, the model used, and why no release pull request was opened or changed. ([#5](https://github.com/roquerodrigo/release-autopilot/pull/5))

## 1.0.0 (2026-11-03)

First release: a GitHub Action that prepares reviewed release pull requests and publishes the release when they are merged.

### New features

- Adds a GitHub Action that keeps one release pull request up to date on every push, with the next version, changelog and notes. ([#1](https://github.com/roquerodrigo/release-autopilot/pull/1))
- Merging the release pull request publishes the tag and GitHub release with the reviewed notes, and needs no configuration file. ([#1](https://github.com/roquerodrigo/release-autopilot/pull/1))
