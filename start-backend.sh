#!/bin/bash

echo "🚀 Starting Bank Management Backend..."
echo ""

cd backend

if ! command -v mvn &> /dev/null
then
    echo "❌ Maven is not installed. Please install Maven first:"
    echo "   sudo apt install maven"
    exit 1
fi

if ! command -v java &> /dev/null
then
    echo "❌ Java is not installed. Please install Java 17+:"
    echo "   sudo apt install openjdk-17-jdk"
    exit 1
fi

echo "✓ Java version:"
java -version
echo ""

echo "✓ Maven version:"
mvn -version
echo ""

echo "📦 Starting Spring Boot application..."
mvn spring-boot:run
