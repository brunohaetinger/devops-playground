# DevOps-Playground

Repo to create a DevOps lab. It should contain the definition for:
- Kubernetes cluster
- Pods:
  - Jenkins
  - Grafana
  - Kotlin API

Tools used:
 
1. Jenkins
2. Helm
3. OpenTofu
4. Prometheus
5. Grafana
6. Kind
7. kubectl

## Quick architecture (what we'll create)

  - Local Kind cluster (Kind will use Podman as node provider).

  - Local registry (registry:2) reachable at localhost:5000 to publish images built with Podman.

  - Namespaces:

    - prod — Kotlin app Pod + Prometheus
    - demo — Kotlin app Pod + Prometheus
    - shared — Jenkins Pod + Grafana Pod

  - Deploy via Helm for Jenkins, Prometheus, Grafana; use OpenTofu as optional IaC wrapper.
