#!/bin/bash

# Career Forward Quiver - Extension Packaging Script
# Creates a production-ready ZIP file for Chrome Web Store submission

set -e  # Exit on error

# Configuration
EXTENSION_DIR="chrome-extension"
VERSION=$(grep '"version"' manifest.json | sed 's/.*"version": "\(.*\)".*/\1/')
OUTPUT_FILE="career-forward-quiver-v${VERSION}.zip"
BUILD_DIR="build"

echo "🚀 Career Forward Quiver Packaging Script"
echo "=========================================="
echo ""
echo "Version: ${VERSION}"
echo "Output: ${OUTPUT_FILE}"
echo ""

# Step 1: Clean up previous build
if [ -d "$BUILD_DIR" ]; then
    echo "🧹 Cleaning previous build..."
    rm -rf "$BUILD_DIR"
fi

if [ -f "$OUTPUT_FILE" ]; then
    echo "🗑️  Removing previous package..."
    rm "$OUTPUT_FILE"
fi

# Step 2: Create build directory
echo "📁 Creating build directory..."
mkdir -p "$BUILD_DIR"

# Step 3: Copy extension files
echo "📦 Copying extension files..."
cp -r icons "$BUILD_DIR/"
cp -r popup "$BUILD_DIR/"
cp -r options "$BUILD_DIR/"
cp -r scripts "$BUILD_DIR/"
cp -r styles "$BUILD_DIR/"
cp manifest.json "$BUILD_DIR/"

# Step 4: Verify production URLs
echo "🔍 Verifying production URLs..."

# Check popup.js
if grep -q "localhost:3000" "$BUILD_DIR/popup/popup.js"; then
    echo "⚠️  WARNING: Found localhost URL in popup.js"
    echo "   Please update to production URL: https://careerforward.io/api"
    read -p "   Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Aborted"
        exit 1
    fi
fi

# Check options.js
if grep -q "localhost:3000" "$BUILD_DIR/options/options.js"; then
    echo "⚠️  WARNING: Found localhost URL in options.js"
    echo "   Please update to production URL: https://careerforward.io/api"
    read -p "   Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Aborted"
        exit 1
    fi
fi

# Check background.js
if grep -q "localhost:3000" "$BUILD_DIR/scripts/background.js"; then
    echo "⚠️  WARNING: Found localhost URL in background.js"
    echo "   Please update to production URL: https://careerforward.io/api"
    read -p "   Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Aborted"
        exit 1
    fi
fi

# Step 5: Create ZIP file
echo "🗜️  Creating ZIP package..."
cd "$BUILD_DIR"
zip -r "../$OUTPUT_FILE" . \
    -x "*.DS_Store" \
    -x "*.git/*" \
    -x "node_modules/*" \
    > /dev/null 2>&1
cd ..

# Step 6: Verify package
echo "✅ Verifying package..."
PACKAGE_SIZE=$(du -h "$OUTPUT_FILE" | cut -f1)
FILE_COUNT=$(unzip -l "$OUTPUT_FILE" | tail -1 | awk '{print $2}')

echo ""
echo "✨ Package created successfully!"
echo "=========================================="
echo "File: $OUTPUT_FILE"
echo "Size: $PACKAGE_SIZE"
echo "Files: $FILE_COUNT"
echo ""

# Step 7: Checklist
echo "📋 Pre-submission Checklist:"
echo "----------------------------"
echo "[ ] Updated version in manifest.json"
echo "[ ] All URLs point to production (careerforward.io)"
echo "[ ] Tested extension with production backend"
echo "[ ] Icons are correct (16, 48, 128, logo)"
echo "[ ] Privacy policy URL is correct"
echo "[ ] Prepared screenshots for store listing"
echo "[ ] Reviewed manifest permissions"
echo ""
echo "Next steps:"
echo "1. Upload $OUTPUT_FILE to Chrome Web Store"
echo "2. Fill out store listing at chrome.google.com/webstore/devconsole"
echo "3. Submit for review"
echo ""
echo "🎉 Done!"

# Cleanup
rm -rf "$BUILD_DIR"
