# Mic Karaoke App (Starter Scaffold)

This repo now includes a **starter scaffold** for building a phone-as-mic karaoke app with auto-tune-ready controls.

## Monorepo layout

- `mobile/` – React Native (Expo) controller UI for mic settings.
- `host/` – Browser host app using Web Audio APIs for live monitor/effects.
- `server/` – Node.js WebSocket signaling server.

## Quick start

### 1) Start signaling server

```bash
cd server
npm install
npm start
```

The server listens on `ws://localhost:8080`.

### 2) Run host app

Serve `host/` with any static server, for example:

```bash
cd host
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

### 3) Run mobile app

```bash
cd mobile
npm install
npm run start
```

Scan the QR in Expo Go.

## What is implemented now

### Mobile (UI starter)
- Sliders for gain, bass, treble, reverb, retune speed.
- Auto-tune and record toggles.
- Basic preset suggestion logic.

### Host (audio starter)
- Connects to WebSocket signaling server.
- Local mic monitor chain via Web Audio:
  - Bass EQ (low shelf)
  - Treble EQ (high shelf)
  - Gain control
- Placeholder control for auto-tune mix.

### Server (signaling starter)
- Accepts WebSocket connections.
- Broadcasts messages between clients (room-less MVP signaling).

## Next implementation steps

1. Replace host local mic source with remote stream from phone via WebRTC.
2. Add room pairing (code/QR) and session ownership.
3. Add karaoke track player + vocal/track mixer bus.
4. Add recording pipeline (wet + optional dry stem).
5. Integrate real-time pitch correction engine.
