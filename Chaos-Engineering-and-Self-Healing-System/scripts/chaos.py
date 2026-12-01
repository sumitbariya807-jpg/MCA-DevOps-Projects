import subprocess
import time
from datetime import datetime

"""Chaos script for Kubernetes self-healing demo.

Every INTERVAL_SECONDS (default: 30s):
  - targets ONLY application Pods using LABEL_SELECTOR (default: app=chaos-node-app)
  - deletes them via kubectl

Kubernetes will recreate the deleted Pods because they are controlled by a Deployment.
"""

# Label selector for the pods we want to delete (application only)
LABEL_SELECTOR = "app=chaos-node-app"

# Delete interval (seconds)
INTERVAL_SECONDS = 30

# Change if you deploy to another namespace
NAMESPACE = "default"

# Safety: never touch Kubernetes system namespaces
SYSTEM_NAMESPACES = {"kube-system", "kube-public", "kube-node-lease"}

# JSONPath for pod names
PODS_JSONPATH = "{.items[*].metadata.name}"


def run(cmd: list[str]) -> str:
    """Run a command and return stdout. Raises if command fails."""
    print(f"[RUN] {' '.join(cmd)}")
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(
            f"Command failed ({result.returncode}).\nSTDOUT:\n{result.stdout}\nSTDERR:\n{result.stderr}"
        )
    return result.stdout.strip()


def get_pods() -> list[str]:
    """Return pod names matching the app label selector."""
    get_cmd = [
        "kubectl",
        "get",
        "pods",
        "-n",
        NAMESPACE,
        "-l",
        LABEL_SELECTOR,
        "-o",
        f"jsonpath={PODS_JSONPATH}",
    ]

    pods_line = run(get_cmd)
    return [p for p in pods_line.split() if p]


def delete_pods_once() -> bool:
    pods = get_pods()

    if not pods:
        print("[INFO] No application pods found to delete yet.")
        return False

    for pod in pods:
        print(f"[CHAOS] Deleting pod: {pod}")
        del_cmd = [
            "kubectl",
            "delete",
            "pod",
            pod,
            "-n",
            NAMESPACE,
            "--grace-period=0",
            "--force",
        ]
        run(del_cmd)

    return True


def wait_for_self_healing(expected_replicas: int, timeout_seconds: int = 25) -> bool:
    """Wait until the application pod count reaches expected_replicas."""
    start = time.time()

    while time.time() - start < timeout_seconds:
        pods = get_pods()
        current = len(pods)

        if current >= expected_replicas:
            print(f"[HEALING] Self-healing OK: pod count back to {current} (expected {expected_replicas}).")
            return True

        print(f"[HEALING] Waiting: current app pod count = {current} / {expected_replicas} ...")
        time.sleep(2)

    print(f"[HEALING] Self-healing TIMEOUT: pod count did not reach {expected_replicas} within {timeout_seconds}s.")
    return False


def main():
    if NAMESPACE in SYSTEM_NAMESPACES:
        raise RuntimeError(f"Refusing to run chaos in system namespace: {NAMESPACE}")

    # Keep this aligned with k8s/deployment.yaml replicas: 2
    expected_replicas = 2

    print("Chaos Engineering - Kubernetes Self-Healing")
    print(f"Namespace      : {NAMESPACE}")
    print(f"Label selector : {LABEL_SELECTOR}")
    print(f"Interval       : {INTERVAL_SECONDS} seconds")
    print(f"Target replicas: {expected_replicas}")
    print("Starting...\n")

    while True:
        start_ts = datetime.now().isoformat(timespec="seconds")
        print(f"[TIME] {start_ts} - Running chaos cycle...")

        try:
            deleted = delete_pods_once()
            if deleted:
                # Self-healing proof: Deployment recreates pods back to desired replicas
                wait_for_self_healing(expected_replicas=expected_replicas)
        except Exception as e:
            print(f"[ERROR] {e}")

        print("\n[WAIT] Sleeping until next cycle...\n")
        time.sleep(INTERVAL_SECONDS)


if __name__ == "__main__":
    main()

