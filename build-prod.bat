@echo off
cd /d "%~dp0frontend"
npm install
npm run build
cd /d "%~dp0backend"
mvn clean package
