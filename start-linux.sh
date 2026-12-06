#!/bin/bash
cd "$(dirname "$0")"
echo "Supernova running at http://localhost:8000  (Ctrl+C to stop)"
(sleep 1; xdg-open http://localhost:8000 2>/dev/null || true) &
python3 -m http.server 8000
