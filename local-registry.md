# create a directory for registry data
mkdir -p ~/local-registry/data

# start a registry container (podman)
podman run -d --name registry \
  -p 5000:5000 \
  -v ~/local-registry/data:/var/lib/registry:Z \
  --restart=always \
  docker.io/library/registry:2

