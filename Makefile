.PHONY: help install dev build preview lint clean all

# Variables
NODE_MODULES := node_modules
DIST := dist

help:
	@echo "Candymouz Project - Available Commands"
	@echo "========================================"
	@echo "make install    - Install project dependencies"
	@echo "make dev        - Start development server (http://localhost:3000)"
	@echo "make build      - Build project for production"
	@echo "make preview    - Preview production build"
	@echo "make lint       - Run TypeScript linter"
	@echo "make clean      - Remove build artifacts"
	@echo "make all        - Install dependencies and build project"
	@echo "make help       - Display this help message"

install:
	@echo "Installing dependencies..."
	npm install

dev:
	@echo "Starting development server on http://localhost:3000"
	npm run dev

build:
	@echo "Building for production..."
	npm run build

preview:
	@echo "Previewing production build..."
	npm run preview

lint:
	@echo "Running TypeScript linter..."
	npm run lint

clean:
	@echo "Cleaning build artifacts..."
	npm run clean

all: clean install build
	@echo "Build complete!"

.DEFAULT_GOAL := help
