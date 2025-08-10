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

## Steps

1. Install prerequisites
2. Create local registry
  - create a directory for registry data
    mkdir -p ~/local-registry/data

  - start a registry container (podman)
    podman run -d --name registry \
      -p 5000:5000 \
      -v ~/local-registry/data:/var/lib/registry:Z \
      --restart=always \
    docker.io/library/registry:2

3. Create Kind cluster configured to use local regitry
4. Build Kotlin API
5. Kubernets Deployment manifest for Kotlin app
6. Deploy Prometheus into Prod and Demo (Helm)
7. Deploy Jenkins + Grafana into `shared` (Helm)
