# NeuroHire Project Folder Structure Script
# Run this script in PowerShell to recreate the project folder structure

$root = Get-Location

# Create main directories
Write-Host "Creating main directories..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path "neurohire" -Force
New-Item -ItemType Directory -Path "neurohire-backend" -Force

# Backend Structure
Write-Host "Setting up Backend..." -ForegroundColor Green
Set-Location "neurohire-backend"
New-Item -ItemType File -Path ".env" -Force
New-Item -ItemType File -Path "package.json" -Force
New-Item -ItemType File -Path "server.js" -Force
Set-Location $root

# Frontend Structure (React + Vite)
Write-Host "Setting up Frontend..." -ForegroundColor Green
Set-Location "neurohire"
$frontendDirs = @(
    "public",
    "src",
    "src/assets",
    "src/components",
    "src/pages",
    "src/services"
)

foreach ($dir in $frontendDirs) {
    New-Item -ItemType Directory -Path $dir -Force
}

# Frontend Base Files
$frontendFiles = @(
    "index.html",
    "package.json",
    "vite.config.js",
    "src/App.css",
    "src/App.jsx",
    "src/index.css",
    "src/main.jsx"
)

foreach ($file in $frontendFiles) {
    New-Item -ItemType File -Path $file -Force
}

# Frontend Components and Pages
Write-Host "Creating components and pages..." -ForegroundColor Cyan
$components = @(
    "src/components/ErrorBoundary.jsx",
    "src/components/PerformanceGraphs.jsx",
    "src/components/Sidebar.css",
    "src/components/Sidebar.jsx"
)

$pages = @(
    "src/pages/CVAnalyzer.css",
    "src/pages/CVAnalyzer.jsx",
    "src/pages/Dashboard.css",
    "src/pages/Dashboard.jsx",
    "src/pages/InterviewSession.css",
    "src/pages/InterviewSession.jsx",
    "src/pages/InterviewSetup.css",
    "src/pages/InterviewSetup.jsx",
    "src/pages/Landing.css",
    "src/pages/Landing.jsx",
    "src/pages/Login.css",
    "src/pages/Login.jsx",
    "src/pages/Performance.css",
    "src/pages/Performance.jsx",
    "src/pages/Welcome.css",
    "src/pages/Welcome.jsx"
)

foreach ($file in $components + $pages) {
    New-Item -ItemType File -Path $file -Force
}

Set-Location $root
Write-Host "Project folder structure created successfully!" -ForegroundColor Green
