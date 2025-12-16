#!/bin/bash
# Quick Preview Fix Script
# Run this when preview is not updating

echo "🔧 Fixing Preview Display Issues..."

echo "1️⃣ Clearing Vite cache..."
rm -rf node_modules/.vite

echo "2️⃣ Clearing dist folder..."
rm -rf dist

echo "3️⃣ Rebuilding project..."
npm run build

echo "✅ Done! Now:"
echo "   - Hard refresh your browser (Ctrl+Shift+R / Cmd+Shift+R)"
echo "   - If using dev server, it should auto-restart"
echo "   - Check browser console for errors (F12)"

echo ""
echo "📝 If still not working:"
echo "   - Clear browser cache (DevTools > Application > Clear storage)"
echo "   - Check if file is actually saved"
echo "   - Verify you're editing the correct file"
echo "   - Check for TypeScript errors: npm run typecheck"
