@echo off
REM Cloudflare Pages build script for Windows
REM This script handles building the project with npm instead of bun

REM Install dependencies with npm
npm ci

REM Build the project
npm run build