#!/bin/bash
# Clean build artifacts and cache

echo "Cleaning build artifacts..."

# Remove Next.js cache
if [ -d ".next" ]; then
    rm -rf .next
    echo "✅ Removed .next directory"
fi

# Remove node_modules/.cache if exists
if [ -d "node_modules/.cache" ]; then
    rm -rf node_modules/.cache
    echo "✅ Removed node_modules/.cache"
fi

echo "✅ Clean complete!"

