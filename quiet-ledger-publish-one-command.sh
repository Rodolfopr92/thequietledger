#!/usr/bin/env bash
set -euo pipefail

REMOTE_URL="https://github.com/Rodolfopr92/thequietledger.git"
REMOTE_WEB="https://github.com/Rodolfopr92/thequietledger"
ARCHIVE_ROOT="${QUIET_LEDGER_ARCHIVE_ROOT:-$HOME/quiet-ledger-local-archives}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
ARCHIVE="$ARCHIVE_ROOT/github-publish-$STAMP"

say() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }
warn() { printf '\n\033[1;33mWARNING: %s\033[0m\n' "$*" >&2; }
die() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

find_project() {
  local exact="$HOME/quiet ledger browser game"
  if [[ -f "$exact/index.html" &&
        -f "$exact/tools/validate-project.mjs" &&
        -f "$exact/tools/build-preview.mjs" ]]; then
    printf '%s\n' "$exact"
    return 0
  fi

  local marker candidate
  while IFS= read -r -d '' marker; do
    candidate="$(cd "$(dirname "$marker")/.." && pwd)"
    [[ "$candidate" == *"/.patch-backups/"* ]] && continue
    [[ "$candidate" == *"/node_modules/"* ]] && continue
    if [[ -f "$candidate/index.html" &&
          -f "$candidate/tools/build-preview.mjs" &&
          -f "$candidate/README.md" ]]; then
      printf '%s\n' "$candidate"
      return 0
    fi
  done < <(
    find "$HOME" -type f -path '*/tools/validate-project.mjs' \
      -not -path '*/.patch-backups/*' \
      -not -path '*/node_modules/*' \
      -print0 2>/dev/null
  )
  return 1
}

command -v git >/dev/null || die "Git is not installed."
command -v node >/dev/null || die "Node.js is not installed."
command -v npx >/dev/null || die "npx is not installed."

PROJECT="$(find_project)" || die "Could not locate the Quiet Ledger project."
say "Located canonical project"
printf '%s\n' "$PROJECT"
cd "$PROJECT"

for required in \
  index.html \
  README.md \
  tools/validate-project.mjs \
  tools/build-preview.mjs; do
  [[ -e "$required" ]] || die "Canonical file missing: $required"
done

mkdir -p "$ARCHIVE" docs/github-migration

say "Recording the pre-publish state"
{
  echo "Quiet Ledger one-command publish"
  echo "UTC: $STAMP"
  echo "Project: $PROJECT"
  echo "Remote: $REMOTE_URL"
  echo
  echo "Largest project files:"
  find . -type f \
    -not -path './.git/*' \
    -not -path './node_modules/*' \
    -printf '%s\t%p\n' |
    sort -nr |
    head -100
} > "$ARCHIVE/pre-publish-inventory.txt"

for file in .gitignore .repomixignore repomix.config.json .gitattributes; do
  [[ ! -f "$file" ]] || cp -a "$file" "$ARCHIVE/${file#.}.before"
done

say "Installing permanent Repomix exclusions"
cat > .repomixignore <<'EOF'
# Recovery history
.patch-backups/**

# Generated builds and caches
dist/**
build/**
out/**
coverage/**
.vite/**
.cache/**

# Repomix must never pack itself
repomix-output*
quiet-ledger-*-repomix.*
*repomix*.xml
*repomix*.md

# Raw production and immutable archives
archive/**
art-packs/**
art-source/**
**/*.zip
**/*.7z
**/*.tar
**/*.tar.gz

# Generated inventories and build cargo
SHA256SUMS.txt
**/SHA256SUMS.txt
**/*.map
**/*.min.js
**/*.min.css

# Dependencies and secrets
node_modules/**
.env
.env.*
EOF

cat > repomix.config.json <<'EOF'
{
  "output": {
    "filePath": "quiet-ledger-core-repomix.md",
    "style": "markdown",
    "compress": true
  },
  "ignore": {
    "customPatterns": [
      ".patch-backups/**",
      "dist/**",
      "build/**",
      "out/**",
      "coverage/**",
      ".vite/**",
      ".cache/**",
      "archive/**",
      "art-packs/**",
      "art-source/**",
      "repomix-output*",
      "quiet-ledger-*-repomix.*",
      "*repomix*.xml",
      "*repomix*.md",
      "SHA256SUMS.txt",
      "**/SHA256SUMS.txt",
      "**/*.map",
      "**/*.zip",
      "**/*.7z",
      "**/*.tar",
      "**/*.tar.gz",
      "node_modules/**",
      ".env",
      ".env.*"
    ]
  },
  "security": {
    "enableSecurityCheck": true
  }
}
EOF

say "Installing Git exclusions without erasing unrelated rules"
touch .gitignore
if grep -q '^# BEGIN QUIET LEDGER SOURCE REPOSITORY$' .gitignore; then
  awk '
    $0=="# BEGIN QUIET LEDGER SOURCE REPOSITORY"{skip=1;next}
    $0=="# END QUIET LEDGER SOURCE REPOSITORY"{skip=0;next}
    !skip{print}
  ' .gitignore > .gitignore.tmp
  mv .gitignore.tmp .gitignore
fi

cat >> .gitignore <<'EOF'

# BEGIN QUIET LEDGER SOURCE REPOSITORY
# Local recovery history
.patch-backups/

# Reproducible generated builds
dist/
build/
out/
coverage/
.vite/
.cache/

# Dependencies, local configuration and secrets
node_modules/
.env
.env.*
!.env.example
*.pem
*.key
.DS_Store
Thumbs.db

# Repomix products
repomix-output*
quiet-ledger-*-repomix.*
*repomix*.xml
*repomix*.md

# Raw art production and immutable packages
# Runtime art under assets/ remains tracked.
archive/
art-packs/
art-source/
*.zip
*.7z
*.tar
*.tar.gz

# Generated integrity inventories and maps
SHA256SUMS.txt
**/SHA256SUMS.txt
*.map

# Temporary files
*.tmp
*.temp
*.bak
*~
# END QUIET LEDGER SOURCE REPOSITORY
EOF

say "Marking media as binary for cleaner Git behavior"
cat > .gitattributes <<'EOF'
* text=auto eol=lf
*.png binary
*.jpg binary
*.jpeg binary
*.webp binary
*.avif binary
*.gif binary
*.mp3 binary
*.wav binary
*.ogg binary
*.dds binary
*.glb binary
*.obj binary
*.pdf binary
EOF

say "Externalizing the backup catacombs and recursive Repomix products"
mkdir -p "$ARCHIVE/repomix-products"
shopt -s nullglob
for file in \
  repomix-output.xml \
  repomix-output.md \
  quiet-ledger-*-repomix.md \
  quiet-ledger-*-repomix.xml; do
  [[ ! -e "$file" ]] || mv "$file" "$ARCHIVE/repomix-products/"
done
shopt -u nullglob

if [[ -d .patch-backups ]]; then
  mv .patch-backups "$ARCHIVE/patch-backups"
fi
mkdir -p .patch-backups
cat > .patch-backups/README.md <<'EOF'
# Local patch backups

This directory is intentionally ignored by Git and Repomix.
The historical pre-Git backup collection was moved to the external migration
archive. Git commits and tags now carry durable source history.
EOF

say "Running the project's own validator"
node tools/validate-project.mjs

say "Proving the generated standalone build remains reproducible"
rm -rf dist
node tools/build-preview.mjs
[[ -s dist/index.html ]] || die "The standalone build did not recreate dist/index.html."

say "Generating and externally preserving a clean Repomix audit"
npx --yes repomix \
  --style markdown \
  --compress \
  --truncate-base64 \
  --output quiet-ledger-core-repomix.md \
  --token-count-tree 20000 \
  --top-files-len 30

[[ -s quiet-ledger-core-repomix.md ]] || die "Repomix did not produce the clean audit."
mv quiet-ledger-core-repomix.md "$ARCHIVE/"

say "Checking the GitHub destination"
if git ls-remote --heads "$REMOTE_URL" | grep -q .; then
  die "The destination contains a branch. Refusing to overwrite remote history."
fi
if git ls-remote --tags "$REMOTE_URL" | grep -q .; then
  die "The destination contains tags. Refusing to overwrite remote history."
fi

say "Creating a genuinely clean Git baseline"
if [[ -d .git ]]; then
  mv .git "$ARCHIVE/preexisting-dot-git"
  printf 'Previous local Git metadata preserved at:\n  %s\n' \
    "$ARCHIVE/preexisting-dot-git"
fi
git init
git branch -M main

# Supply repository-local identity only when the workstation has none.
git config user.name >/dev/null 2>&1 ||
  git config user.name "Rodolfo P Rodrigues"
git config user.email >/dev/null 2>&1 ||
  git config user.email "Rodolfopr92@users.noreply.github.com"

git add -A

say "Auditing the exact payload before commit"
python3 - <<'PY'
import pathlib, subprocess, sys

raw = subprocess.check_output(
    ["git", "diff", "--cached", "--name-only", "-z"]
)
paths = [
    item.decode("utf-8", "surrogateescape")
    for item in raw.split(b"\0")
    if item
]

oversized = []
html_cargo = []
large = []
total = 0

for rel in paths:
    path = pathlib.Path(rel)
    if not path.is_file():
        continue
    size = path.stat().st_size
    total += size
    if size >= 95 * 1024 * 1024:
        oversized.append((size, rel))
    elif size >= 20 * 1024 * 1024:
        large.append((size, rel))
    if path.suffix.lower() == ".html" and size >= 5 * 1024 * 1024:
        html_cargo.append((size, rel))

print(f"Staged files: {len(paths)}")
print(f"Staged bytes: {total:,} ({total / 1024 / 1024:.2f} MiB)")

for title, rows in (
    ("Large files", large),
    ("Oversized files", oversized),
    ("Bundled HTML cargo", html_cargo),
):
    if rows:
        print(title + ":")
        for size, rel in sorted(rows, reverse=True):
            print(f"  {size / 1024 / 1024:9.2f} MiB  {rel}")

if total >= 2 * 1024 * 1024 * 1024:
    sys.exit("ABORT: staged repository exceeds 2 GiB.")
if oversized or html_cargo:
    sys.exit("ABORT: unsafe files are staged.")
PY

for ignored in .patch-backups dist art-source art-packs archive; do
  git check-ignore -q "$ignored" ||
    die "Expected ignored path is not ignored: $ignored"
done

say "Writing the migration record"
python3 - "$PROJECT" "$ARCHIVE" "$STAMP" <<'PY'
import hashlib, json, pathlib, subprocess, sys

project = pathlib.Path(sys.argv[1])
archive = pathlib.Path(sys.argv[2])
stamp = sys.argv[3]

def sha(path):
    h = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

staged = subprocess.check_output(
    ["git", "diff", "--cached", "--name-only"],
    text=True
).splitlines()

manifest = {
    "schema_version": 1,
    "project": "The Quiet Ledger",
    "operation": "clean-source-github-publication",
    "utc_stamp": stamp,
    "remote": "https://github.com/Rodolfopr92/thequietledger",
    "project_root": str(project),
    "external_archive": str(archive),
    "staged_file_count_before_manifest": len(staged),
    "externalized": {
        "patch_backups": (archive / "patch-backups").exists(),
        "repomix_products": sorted(
            str(p.relative_to(archive))
            for p in (archive / "repomix-products").glob("*")
        )
    },
    "configuration_sha256": {
        ".gitignore": sha(project / ".gitignore"),
        ".gitattributes": sha(project / ".gitattributes"),
        ".repomixignore": sha(project / ".repomixignore"),
        "repomix.config.json": sha(project / "repomix.config.json")
    },
    "policy": {
        "tracked_runtime_assets": "assets/",
        "excluded_raw_art": ["art-source/", "art-packs/", "archive/"],
        "excluded_generated_build": "dist/",
        "excluded_local_recovery": ".patch-backups/"
    }
}

target = project / "docs" / "github-migration" / "github-publication-manifest.json"
target.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
PY

git add \
  .gitignore \
  .gitattributes \
  .repomixignore \
  repomix.config.json \
  docs/github-migration/github-publication-manifest.json

say "Creating the verified baseline commit"
if git diff --cached --quiet; then
  die "No source changes are staged."
fi

git commit -m "chore: establish Quiet Ledger source baseline"

TAG="quiet-ledger-source-baseline-$(date -u +%Y%m%d-%H%M%S)"
git tag -a "$TAG" -m "Verified Quiet Ledger source baseline"

say "Configuring the existing GitHub repository"
if git remote get-url origin >/dev/null 2>&1; then
  CURRENT_ORIGIN="$(git remote get-url origin)"
  if [[ "$CURRENT_ORIGIN" != "$REMOTE_URL" &&
        "$CURRENT_ORIGIN" != "${REMOTE_URL%.git}" ]]; then
    git remote rename origin preexisting-origin
    git remote add origin "$REMOTE_URL"
  fi
else
  git remote add origin "$REMOTE_URL"
fi

say "Pushing main and the baseline tag"
if ! git push -u origin main; then
  warn "HTTPS push failed. Retrying through GitHub CLI or SSH when available."
  if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then
    git remote set-url origin "https://github.com/Rodolfopr92/thequietledger.git"
    gh auth setup-git
    git push -u origin main
  elif ssh -o BatchMode=yes -T git@github.com 2>&1 |
       grep -qi 'successfully authenticated'; then
    git remote set-url origin "git@github.com:Rodolfopr92/thequietledger.git"
    git push -u origin main
  else
    die "GitHub authentication is unavailable. Authenticate GitHub, then rerun this same command."
  fi
fi
git push origin "$TAG"

say "Verifying the published repository"
git ls-remote --heads origin main | grep -q . ||
  die "Remote main branch could not be verified."
git ls-remote --tags origin "$TAG" | grep -q . ||
  die "Remote baseline tag could not be verified."

git status --short
git log --oneline --decorate -3

printf '\n\033[1;32mQuiet Ledger is published successfully.\033[0m\n'
printf 'Repository: %s\n' "$REMOTE_WEB"
printf 'Baseline tag: %s\n' "$TAG"
printf 'External local archive: %s\n' "$ARCHIVE"
printf '\nRaw art remains local and excluded. Back it up separately before removal.\n'
