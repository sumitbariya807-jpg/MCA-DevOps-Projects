# Chaos Engineering and Self-Healing System (MCA DevOps Mini Project)

A beginner-friendly **Chaos Engineering + Self-Healing demo** using:
- **Node.js + Express** web app (**2 replicas**)
- **Docker** (containerize app)
- **Kubernetes (Minikube)** (delete app pods every 30 seconds)
- **Prometheus + Grafana** (monitor app metrics)

> Self-healing proof: Kubernetes Deployment continuously recreates Pods after they are deleted.

---

## 1) Project Overview

### What you will see
1. Deploy a Node.js web app to Kubernetes with **2 replicas**.
2. Run a Python chaos script that **deletes application pods every 30 seconds**.
3. Kubernetes automatically recreates deleted pods to maintain desired replicas (**self-healing**).
4. Prometheus scrapes the app `/metrics` endpoint.
5. Grafana dashboard visualizes metrics while chaos runs.

### Architecture diagram (description)
- **Browser** → hits **NodePort Service** → routes to **Kubernetes Pods** (Node.js Express app)
- **Python chaos.py** → runs `kubectl delete pod ...` for pods matching label `app=chaos-node-app`
- **Kubernetes Deployment controller** → recreates pods to restore replica count
- **Prometheus** → scrapes `chaos-node-service:3000/metrics`
- **Grafana** → queries Prometheus and displays dashboards

---

## 2) Folder Structure

```text
Chaos-Engineering-and-Self-Healing-System/
  TODO.md
  README.md
  app/
    app.js
    package.json
    Dockerfile
  k8s/
    deployment.yaml
    service.yaml
  scripts/
    chaos.py
  monitoring/
    prometheus-config.yaml
    prometheus-deployment.yaml
    grafana-deployment.yaml
    grafana-dashboard.json
```

---

## 3) Prerequisites

### Install (one-time)
- **Node.js (LTS)**
- **Docker Desktop**
- **Minikube** (and kubectl)
- **Python 3.x**

Verify:
```bat
python --version
```

---

## 4) Setup on Windows (Step-by-step)

### A) Node.js
1. Install **Node.js LTS** from: https://nodejs.org/
2. Verify:
```bat
node -v
npm -v
```

### B) Docker Desktop
1. Install Docker Desktop.
2. Start Docker Desktop.
3. Verify:
```bat
docker --version
```

### C) Minikube
1. Install Minikube: https://minikube.sigs.k8s.io/docs/start/
2. Start Minikube:
```bat
minikube start --driver=docker
```
3. Verify:
```bat
kubectl version --client
kubectl get nodes
```

### D) kubectl
```bat
kubectl get pods
```

---

## 5) Build Docker image

From project root (VS Code terminal):
```bat
cd Chaos-Engineering-and-Self-Healing-System

docker build -t chaos-node-app:1.0 .\app
```

> Kubernetes Deployment uses:
> - `image: chaos-node-app:1.0`
> - `imagePullPolicy: Never`

Load the local image into Minikube:
```bat
minikube image load chaos-node-app:1.0
```

---

## 6) Deploy to Kubernetes

### A) Apply Kubernetes manifests
```bat
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

### B) Verify Kubernetes deployment + pod labels (Requirement #1)
```bat
# 1) View deployment
kubectl get deployments chaos-node-app

# 2) View labels on pods
kubectl get pods -l app=chaos-node-app --show-labels
```

> Chaos targets only pods with label selector: `app=chaos-node-app`.

### C) Watch pods in real time (Requirement #5)
Open a second terminal:
```bat
kubectl get pods -l app=chaos-node-app -w
```

### D) Get NodePort URL (app access)
```bat
kubectl get service chaos-node-service
```
Copy the `NodePort` (default is `30080` in the manifest).

Open in browser:
- `http://<minikube-ip>:30080/`

Minikube IP:
```bat
minikube ip
```

Expected homepage text:
> **Chaos Engineering Project Running Successfully**

---

## 7) Run chaos script (simulate failures)

### A) Verify Python
```bat
python --version
```

### B) View useful commands first (Requirement #5)
- View deployments:
```bat
kubectl get deployments
```
- View pod labels:
```bat
kubectl get pods -l app=chaos-node-app --show-labels
```
- Watch pods:
```bat
kubectl get pods -l app=chaos-node-app -w
```

### C) Run chaos script (Requirement #2)
```bat
python scripts\chaos.py
```

What it does:
- Every **30 seconds** it:
  - finds pods with label `app=chaos-node-app` (application pods only)
  - deletes them using kubectl
  - waits until pod count returns to **2** and prints self-healing status

> Console messages include:
- `[CHAOS] Deleting pod: <pod>`
- `[HEALING] Self-healing OK ...` (or TIMEOUT)

---

## 8) Observe Kubernetes Self-Healing (Requirement #4)

### Why pods are recreated
Your app is managed by a **Kubernetes Deployment**.
- Deployment controller keeps the desired replica count: **2**.
- When chaos.py deletes pods, the Deployment controller creates replacement pods.

### How to verify
While `chaos.py` is running, use:
```bat
kubectl get pods -l app=chaos-node-app -w
```
You should see pods terminating and new pods starting repeatedly.

Also check events (optional):
```bat
kubectl describe deployment chaos-node-app
```

---

## 9) Prometheus + Grafana (Monitoring Upgrade)

### A) Deploy Prometheus
```bat
kubectl apply -f monitoring\prometheus-deployment.yaml
```
Check:
```bat
kubectl get pods -l app=prometheus
kubectl get svc prometheus
```

### B) Deploy Grafana
```bat
kubectl apply -f monitoring\grafana-deployment.yaml
```

Grafana NodePort is set to **30090**.

Get Minikube IP:
```bat
minikube ip
```

Open:
- http://<minikube-ip>:30090

Login:
- **admin / admin**

### C) Import Grafana dashboard
1. Go to **Dashboards → New → Import**
2. Paste/Upload `monitoring/grafana-dashboard.json`
3. Datasource: **Prometheus**
4. Import

Dashboard shows (already included in JSON):
- **HTTP Request Rate (app)** via `http_request_total`
- **App Uptime** via `app_uptime_seconds`

---

## 10) Chaos Engineering & Self-Healing (MCA viva ready)

### What is Chaos Engineering?
Chaos Engineering intentionally injects failures into a system (for example, deleting pods, killing processes, introducing latency) to prove the system behaves as expected under real-world stress.

### What is Self-Healing?
Self-Healing is the ability of a system to automatically recover from failures without manual intervention. In Kubernetes, controllers like **Deployments** restore the desired state by recreating missing pods.

### Real-world use cases
- **Netflix**: Resilience testing (e.g., controlled failures) to ensure services remain available.
- **Amazon**: Chaos/resilience experiments to validate fault tolerance in distributed systems.
- **Google**: Reliability and automated recovery patterns across large-scale services.

---

## 11) Production-style but beginner-friendly notes
- Uses **readiness/liveness probes** in the Deployment
- Uses **labels + selectors** properly
- Uses `imagePullPolicy: Never` for local Minikube
- App exposes metrics at **`/metrics`** for Prometheus

---

## 12) Expected outputs / screenshots to capture (MCA DevOps viva)

Capture these moments while running the demo:

1. **Deployment view**
   - Run: `kubectl get deployments chaos-node-app`
   - Screenshot: replica count shows `2`

2. **Pod labels**
   - Run: `kubectl get pods -l app=chaos-node-app --show-labels`
   - Screenshot: pods show label `app=chaos-node-app`

3. **Chaos deletion + recreation (real time)**
   - Run: `kubectl get pods -l app=chaos-node-app -w`
   - Screenshot: pods disappear and new pods come back

4. **Chaos script console messages**
   - Screenshot: lines like
     - `[CHAOS] Deleting pod: <name>`
     - `[HEALING] Self-healing OK ...`

5. **Prometheus status**
   - Open Prometheus (in pod) or add a port-forward (optional) and screenshot:
     - queries for `http_request_total` and `app_uptime_seconds`

6. **Grafana dashboard**
   - Screenshot dashboard panels while chaos is running.
   - Show that metrics continue to flow (service stays available).

---

## Troubleshooting

### Pod image pull error
If you see `ErrImagePull` / `ImagePullBackOff`, ensure:
- built image tag: `chaos-node-app:1.0`
- loaded image into Minikube: `minikube image load chaos-node-app:1.0`
- `imagePullPolicy: Never` is correct

### NodePort not reachable
- confirm service exists:
```bat
kubectl get svc chaos-node-service
```
- confirm minikube IP and nodePort

---

## Clean up
```bat
kubectl delete -f k8s\service.yaml
kubectl delete -f k8s\deployment.yaml
kubectl delete -f monitoring\grafana-deployment.yaml
kubectl delete -f monitoring\prometheus-deployment.yaml
```

