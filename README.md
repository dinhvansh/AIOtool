# BeeSky Tools (AIOtool)

Local-first toolkit using the OpenFile engines and BeeSky UI v0.3: white, black and yellow, with colored category icons. Web + Tauri Windows desktop from the same generated source.

## Run locally

Requirements: Git, Node.js 22+ (use latest patch), npm.

```sh
git clone https://github.com/dinhvansh/AIOtool.git
cd AIOtool
node bootstrap.mjs
cd app
npm ci
npm run dev
```

For a web build: `npm run typecheck && npm run build` in app. After successful build, `docker compose -f deploy/compose.yaml up -d --build` in app serves on 127.0.0.1:8080. Configure DNS/TLS separately.

Windows desktop preview: install Rust stable, MSVC C++ build tools and WebView2, then from app after web build run `cd desktop`, `npm install`, `npx tauri build`. No signed installer or public release yet.

## Architecture

This repository tracks BeeSky's source overlay and a deterministic generator. The generator clones the pinned OpenFile commit into the ignored app/ directory and patches the UI, without replacing individual processing engines. It refuses to overwrite existing app/. Preserve upstream MIT license and attribution. Upstream dependency licenses are not covered by MIT alone. No production releases before licensing and network audit (especially AGPL dependencies and remote model assets). Desktop upstream update/rollback is disabled in preview. Some upstream labels remain English; homepage language toggle is partial. See QA.md.

Upstream: https://github.com/aniruddhaadak80/OpenFile/tree/bc8064615069ac24a324ee1a07bb9a35b586ea26
