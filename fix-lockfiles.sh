#!/bin/bash

# Define your project directory
PROJECT_DIR="/home/schizokidz/portfolio/once ui/FBoH once-ui"

echo "Navigating to project directory..."
cd "$PROJECT_DIR" || { echo "Directory not found!"; exit 1; }

# Remove conflicting lockfiles
echo "Removing conflicting lockfiles..."
[ -f yarn.lock ] && rm yarn.lock && echo "Removed yarn.lock"
[ -f pnpm-lock.yaml ] && rm pnpm-lock.yaml && echo "Removed pnpm-lock.yaml"

# Confirm using npm
echo "Setting up for npm..."
[ -f package-lock.json ] && echo "Found package-lock.json — OK" || echo "package-lock.json not found — will be created after install."

# Install dependencies using npm
echo "Installing dependencies with npm..."
npm install

echo "✅ Done. Your project is now clean and npm-ready."
