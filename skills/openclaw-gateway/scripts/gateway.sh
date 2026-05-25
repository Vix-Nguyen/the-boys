#!/usr/bin/env bash
set -euo pipefail

cmd="${1:-status}"

case "$cmd" in
  on|start)
    openclaw gateway start
    openclaw gateway status
    ;;
  off|stop)
    openclaw gateway stop
    openclaw gateway status || true
    ;;
  restart)
    openclaw gateway restart
    openclaw gateway status
    openclaw channels status --deep
    ;;
  status)
    openclaw gateway status
    openclaw channels status --deep || true
    ;;
  *)
    echo "Usage: $0 {on|off|restart|status}" >&2
    exit 2
    ;;
esac
