#!/bin/sh
# Packages the extension into dist/tranquility-<version>.zip (upload this to addons.mozilla.org).
set -e
cd "$(dirname "$0")"
VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' manifest.json | head -1)
mkdir -p dist
rm -f "dist/tranquility-$VERSION.zip"
zip -qr "dist/tranquility-$VERSION.zip" manifest.json src popup icons
echo "dist/tranquility-$VERSION.zip"
