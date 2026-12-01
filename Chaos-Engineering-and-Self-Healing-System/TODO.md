# TODO - Chaos Engineering and Self-Healing System

- [x] Create project folder structure
- [x] Add Node.js Express app (app.js + package.json)
- [x] Add Dockerfile for the Node app
- [x] Add Kubernetes manifests (deployment.yaml + service.yaml)
- [x] Add Prometheus + Grafana manifests (monitoring/*)
- [x] Add chaos script (scripts/chaos.py)
- [x] Write/upgrade README with full Windows + Minikube run commands
- [x] Upgrade chaos.py:
  - [x] Delete only app pods via label selector
  - [x] Clear console messages for deletion + self-healing
  - [x] Self-healing status check (wait for replicas)
- [ ] Add architecture diagram image file (optional for screenshots)
- [ ] Add viva “expected outputs” screenshots checklist in README (completed)

