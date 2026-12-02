<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0F766E&height=170&section=header&text=Node%20Graceful%20Shutdown%20Lab&fontSize=34&fontColor=F8FAFC&animation=fadeIn" width="100%" alt="Animated project header">
</p>
<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=21&duration=2600&pause=700&color=2DD4BF&center=true&vCenter=true&width=760&lines=Stop%20accepting%20work%2C%20drain%20requests%2C%20then%20exit%20cleanly" alt="Animated project tagline">
</p>
<p align="center">
  <img src="https://img.shields.io/github/license/CyberLoop-dev/node-graceful-shutdown-lab?style=for-the-badge" alt="MIT license">
  <img src="https://img.shields.io/github/languages/top/CyberLoop-dev/node-graceful-shutdown-lab?style=for-the-badge" alt="Top language">
  <img src="https://img.shields.io/github/stars/CyberLoop-dev/node-graceful-shutdown-lab?style=for-the-badge" alt="GitHub stars">
  <img src="https://img.shields.io/github/last-commit/CyberLoop-dev/node-graceful-shutdown-lab?style=for-the-badge" alt="Last commit">
</p>
<p align="center"><img src="assets/mark.svg" width="190" alt="Node Graceful Shutdown Lab project mark"></p>

## 🧭 Overview

A local Node.js HTTP server that makes graceful shutdown observable. It tracks active requests, stops accepting new work after SIGINT or SIGTERM, lets in-flight requests finish, and enforces a configurable shutdown deadline.

## ✨ Features

- 🧮 Track active requests while the server is running.
- 🛑 Stop accepting new work when a shutdown signal arrives.
- ⏳ Let existing requests drain before the process exits.
- 🚦 Demonstrate a deadline for requests that do not finish in time.

## 🖥️ Demo

No hosted demo is published. The project reads only local environment metadata or serves a local-only demonstration endpoint.

## 🚀 Quick Start

```bash
npm start
```
In another terminal, run `curl 'http://127.0.0.1:4174/slow?ms=5000'`, then press Ctrl+C in the server terminal. Requires Node.js 18 or newer.

## 🧰 Tech Stack

- **Node.js 18+** — built-in `node:http` and process signals
- **No external dependencies**

## 📁 Folder Structure

```text
package.json
server.js
assets/mark.svg
README.md
LICENSE
.gitignore
```

## 🗺️ Roadmap

- 🧪 Add a configurable shutdown deadline through an environment variable.
- 📊 Add structured JSON lifecycle logs.
- 🔌 Add an optional endpoint that reports active request counts.

## 🤝 Contributing

- 🧩 Open an issue with a reproducible example or a concrete improvement.
- 🔧 Keep pull requests small and document behavior changes.
- 📝 Never add network calls or destructive defaults without a clear explanation.

## 📄 License

MIT License. See [LICENSE](LICENSE).

<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F766E,100:111827&height=100&section=footer&animation=fadeIn" width="100%" alt="Animated wave footer"></p>
