#!/usr/bin/env bash
set -euo pipefail
BACKUP_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT="$(cd "$BACKUP_DIR/../.." && pwd)"
while IFS= read -r rel; do
  rm -rf "$PROJECT/$rel"
  if [ -e "$BACKUP_DIR/previous/$rel" ]; then
    mkdir -p "$(dirname "$PROJECT/$rel")"
    mv "$BACKUP_DIR/previous/$rel" "$PROJECT/$rel"
  fi
done < "$BACKUP_DIR/installed-targets.txt"
echo "Rolled back art intake from $BACKUP_DIR"
