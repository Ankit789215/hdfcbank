#!/bin/bash

echo "🚀 Starting Bank Management Frontend..."
echo ""

if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install Node.js and npm first:"
    echo "   sudo apt install nodejs npm"
    exit 1
fi

echo "✓ Node version:"
node -version
echo ""

echo "✓ npm version:"
npm -version
echo ""

if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🌐 Starting development server..."
npm run dev
