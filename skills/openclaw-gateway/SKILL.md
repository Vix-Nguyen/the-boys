---
name: openclaw-gateway
description: Start, stop, restart, or check the local OpenClaw gateway for Discord/mobile access. Use when the user asks to turn OpenClaw on or off, restart OpenClaw, check if the gateway is running, or prepare OpenClaw for Discord work.
---

# OpenClaw Gateway

Use this skill to manage the local OpenClaw gateway service.

## Commands

Run from the workspace root:

```bash
bash skills/openclaw-gateway/scripts/gateway.sh status
bash skills/openclaw-gateway/scripts/gateway.sh on
bash skills/openclaw-gateway/scripts/gateway.sh off
bash skills/openclaw-gateway/scripts/gateway.sh restart
```

## Behavior

- `on`: starts the LaunchAgent gateway service, then checks status.
- `off`: stops the LaunchAgent gateway service, then checks status.
- `restart`: restarts the gateway service, then checks status and Discord connection.
- `status`: checks gateway service status and Discord channel status.

## Notes

- The gateway must be running for Discord DMs and scheduled reports to work.
- The gateway can stay off when the user is not using OpenClaw.
- If Discord is connected but message reading is unreliable, check the Discord Developer Portal Message Content Intent.
- Do not reset OpenClaw state or remove paired devices unless the user explicitly asks.
