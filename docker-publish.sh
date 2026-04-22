#!/usr/bin/env bash

set -euo pipefail

image_repository="${IMAGE_REPOSITORY:-boltz/web-app}"
image_tag="${IMAGE_TAG:-latest}"
network="${NETWORK:-mainnet}"
platforms="${PLATFORMS:-linux/amd64,linux/arm64}"
dockerfile="${DOCKERFILE:-Dockerfile}"
build_context="${BUILD_CONTEXT:-.}"
push_latest="${PUSH_LATEST:-false}"
vite_boltz_api_url="${VITE_BOLTZ_API_URL:-}"

cmd=(
  docker
  buildx
  build
  --push
  --platform
  "${platforms}"
  --file
  "${dockerfile}"
  --build-arg
  "NETWORK=${network}"
  --tag
  "${image_repository}:${image_tag}"
)

if [[ -n "${vite_boltz_api_url}" ]]; then
  cmd+=(
    --build-arg
    "VITE_BOLTZ_API_URL=${vite_boltz_api_url}"
  )
fi

if [[ "${push_latest}" == "true" && "${image_tag}" != "latest" ]]; then
  cmd+=(
    --tag
    "${image_repository}:latest"
  )
fi

cmd+=("${build_context}")

printf 'Publishing %s:%s for %s\n' "${image_repository}" "${image_tag}" "${platforms}"
printf 'Using network=%s\n' "${network}"

if [[ -n "${vite_boltz_api_url}" ]]; then
  printf 'Using VITE_BOLTZ_API_URL=%s\n' "${vite_boltz_api_url}"
fi

printf 'Running:'
printf ' %q' "${cmd[@]}"
printf '\n'

"${cmd[@]}"
