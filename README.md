# 🐳 Dockerize a Full-Stack Application

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

> 🏷️ **GitOps Learning Project** — hands-on DevOps learning. Starter code only: no secrets, no production deployment.

Run a complete full-stack app — static frontend, Node.js API, and PostgreSQL — with **one command** using Docker Compose and multi-stage builds.

## ✨ Features
- 📦 **Multi-stage Dockerfile** — small, production-style API image, non-root user
- 🧩 **Docker Compose** — frontend + API + database wired on one network
- ❤️ **Healthchecks** — services wait until dependencies are actually ready
- 💾 **Named volume** — database data survives container restarts
- 🔐 **`.env.example`** — configuration template; real secrets never committed

## 🏗️ Architecture
```mermaid
flowchart LR
    U[Browser] -->|localhost:8080| F[Frontend<br/>nginx]
    F -->|/api| A[API<br/>Node.js]
    A --> D[(PostgreSQL)]
```

## 🚀 Quick start
```bash
cp .env.example .env   # local-only placeholder values
docker compose up --build
# Frontend: http://localhost:8080
# API:      http://localhost:3000/health
docker compose down    # stop (add -v to wipe the demo volume)
```

## 📁 Project structure
```text
.
├── docker-compose.yml
├── .env.example
├── frontend/          # static site served by nginx
│   ├── Dockerfile
│   └── index.html
└── backend/           # Node.js API (no framework needed)
    ├── Dockerfile
    ├── package.json
    └── server.js
```

## 🗺️ Roadmap
- [ ] GitHub Actions image build (no push without approval)
- [ ] Kubernetes manifests for the same stack
- [ ] Redis cache service

## 🔐 Safety notes
Placeholder credentials in `.env.example` are for local learning only. Never reuse them anywhere real.

---
Built by [Mahesh Potdar (@Maahesh24)](https://github.com/Maahesh24) · ⭐ Star if it helps your DevOps journey!
