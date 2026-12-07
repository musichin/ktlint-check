# ✅ ktlint-check

[![CI](https://github.com/musichin/ktlint-check/actions/workflows/ci.yml/badge.svg)](https://github.com/musichin/ktlint-check/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/musichin/ktlint-check/branch/main/graph/badge.svg?token=W2AT4FOVAH)](https://codecov.io/gh/musichin/ktlint-check)

A lightweight **GitHub Action** that runs [ktlint](https://ktlint.github.io) on your Kotlin code and annotates Pull Requests with inline warnings, errors, or notices — using [GitHub workflow commands](https://docs.github.com/actions/reference/workflow-commands-for-github-actions).

## 🚀 Features

- 🧹 Runs [ktlint](https://ktlint.github.io) to lint Kotlin code.
- 📝 Adds inline annotations directly to GitHub PRs.
- ⚡ Zero setup on GitHub-hosted runners: Just drop it into your workflow.
- 🔒 **No `GITHUB_TOKEN` or permissions needed** — uses GitHub-native workflow commands.

## 📦 Quick Start

See [action.yml](action.yml)

**Basic:**

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: musichin/ktlint-check@v5
    with:
      ktlint-version: '2.0.0'
```
> ⚠️ Always specify a ktlint-version to avoid surprises.

**Advanced**

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: musichin/ktlint-check@v5
    continue-on-error: true
    with:
      ktlint-version: '2.0.0@sha256:863fb449dff3d682a28eef9d00efec86e7da80228a413a11d235eda7472478e5'
      level: 'warning'

      # ktlint
      relative: true
      reporter: |
        plain,output=ktlint_report.txt
        json,output=ktlint_report.json
      patterns: |
        **/*.kt
        !**/generated/**
```
> 🔒 Append `@sha256:<checksum>` to `ktlint-version` to verify ktlint before it runs. Use the checksum of the `ktlint` asset from the ktlint release.

> ℹ️ All relevant ktlint arguments are supported, check `ktlint --help` for more information.

## ☕ Requirements

- **ktlint** 1.0.0 or newer.
- **Java** 17 or newer on the runner, since ktlint runs on the JVM.

GitHub-hosted runners (Ubuntu, Windows, macOS) already include Java, so no extra step is needed there. On self-hosted runners or in containers without Java, set it up before this action, e.g. with [actions/setup-java](https://github.com/actions/setup-java):

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-java@v6
    with:
      distribution: 'temurin'
      java-version: '21'
  - uses: musichin/ktlint-check@v5
    with:
      ktlint-version: '2.0.0'
```

## Example

![](example.jpg)

## 📝 License

MIT License © 2025 Anton Musichin
