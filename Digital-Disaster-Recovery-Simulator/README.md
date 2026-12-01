# Digital Disaster Recovery Simulator (MCA DevOps Mini Project)

A full-stack **DevOps disaster recovery simulator** with:
- **React** dashboard (real-time)
- **Node.js/Express** backend simulation engine
- Simulated **Primary Server**, **Backup Server**, **Database**, and **Network**
- Buttons to **crash server**, **crash database**, **crash network**
- **Automatic recovery** simulation
- **Recovery logs + incident timeline**
- **Prometheus + Grafana** monitoring
- **Docker** containerization (local runnable)
- **Jenkins CI/CD** pipeline configuration

> Local-first: run with `docker compose up`.

---

## Repo structure
```text
Digital-Disaster-Recovery-Simulator/
  README.md
  TODO.md

  docker-compose.yml

  frontend/
    package.json
    src/
      App.jsx
      main.jsx
      api.js
      components/
    public/
    Dockerfile

  backend/
    package.json
    src/
      index.js
      sim/
        state.js
        rules.js
        recovery.js
      routes/
        api.js
      ws/
        server.js
      metrics/
        metrics.js
    Dockerfile

  monitoring/
    prometheus.yml
    grafana/
      provisioning/
        datasources/datasource.yml
      dashboards/
        recovery-dashboard.json

  cicd/
    Jenkinsfile
```

---

## Quick start (Docker Compose)

### 1) Build and run
From project root:
```bat
docker compose up --build
```

### 2) Open services
- Frontend: http://localhost:5173
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3000 (admin/admin by default)

---

## Usage (Simulator)
1. Open the dashboard.
2. Click:
   - **Crash Primary Server** (simulates failover to Backup)
   - **Crash Database** (simulates DB outage + recovery)
   - **Crash Network** (simulates connectivity outage + recovery)
3. Watch:
   - health cards update in real-time
   - incident timeline grows
   - recovery log entries appear

---

## Monitoring
- Backend exposes Prometheus metrics at `/metrics`.
- Prometheus scrapes backend.
- Grafana dashboard visualizes incident counters and health state.

---

## Jenkins CI/CD
- Pipeline definition: `cicd/Jenkinsfile`
- Typical stages:
  - checkout
  - install & build frontend/backend
  - docker build (and optional push)
  - docker compose smoke check

---

## Architecture diagram
- A diagram will be placed under `docs/architecture-diagram.svg`.

---

## Notes
This simulator is designed for a local MCA mini project demo; it focuses on clarity and runnable behavior rather than production-grade distributed systems.

