#!/usr/bin/env bash
set -euo pipefail

if [[ ${1-} == --help || ${1-} == -h ]]; then
  printf 'Usage: %s ["Commit message"]\nStages all project changes, commits them, and pushes main to origin.\n' "${0##*/}"
  exit 0
fi

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

if [[ $(git branch --show-current) != main ]]; then
  printf 'Switch to main before publishing the site.\n' >&2
  exit 1
fi

for state in MERGE_HEAD CHERRY_PICK_HEAD REVERT_HEAD rebase-merge rebase-apply sequencer; do
  if [[ -e $(git rev-parse --git-path "$state") ]]; then
    printf 'Finish or abort the in-progress Git operation before publishing. See git status.\n' >&2
    exit 1
  fi
done

git add -A
if ! git diff --cached --quiet --; then
  git commit -m "${*:-Update research site}"
fi

# Incorporate edits made on GitHub before pushing local commits.
if ! git pull --rebase origin main; then
  printf 'Could not sync with GitHub. See git status. If a rebase is in progress, resolve it or run git rebase --abort before retrying.\n' >&2
  exit 1
fi

git push origin main
printf 'Push complete. Any new commits to main will be deployed by GitHub Actions.\n'
