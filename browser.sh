#!/bin/sh
set -eu
cd "$(dirname "$0")"
profile=$(mktemp -d "$PWD/.chrome.XXXXXX")
trap 'rm -rf "$profile"' EXIT
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-background-networking --no-first-run --no-default-browser-check --user-data-dir="$profile" --virtual-time-budget=1500 --dump-dom "file://$PWD/index.html#test" | grep -o '<title>PASS</title>'
