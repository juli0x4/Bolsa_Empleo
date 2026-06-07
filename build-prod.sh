#!/usr/bin/env bash
cd "$(dirname "$0")/frontend"
npm install
npm run build
cd ../backend
mvn clean package
