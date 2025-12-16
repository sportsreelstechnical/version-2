# Preview Display Troubleshooting Guide

## 🚨 Quick Fix (Try This First!)

### Option 1: Run the Fix Script
```bash
./fix-preview.sh
```

### Option 2: Manual Quick Fix
```bash
# Clear cache and rebuild
rm -rf node_modules/.vite dist
npm run build

# Then hard refresh browser:
# Chrome/Edge: Ctrl + Shift + R (Windows) | Cmd + Shift + R (Mac)
# Firefox: Ctrl + F5 (Windows) | Cmd + Shift + R (Mac)
```

---

## 🔍 Diagnostic Checklist

### Problem: Code changes not appearing in preview

#### Step 1: Verify File is Saved
- [ ] Check for dot (•) in editor tab (unsaved changes)
- [ ] Check file timestamp in file explorer
- [ ] Try closing and reopening the file

#### Step 2: Check Vite Dev Server
- [ ] Dev server should auto-restart when files change
- [ ] Look for "hmr update" messages in terminal
- [ ] Check for error messages in terminal

#### Step 3: Check Browser
- [ ] Hard refresh: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
- [ ] Open DevTools Console (F12) - look for errors
- [ ] Check Network tab for failed requests
- [ ] Try incognito/private browsing mode

#### Step 4: Clear All Caches
```bash
# Vite cache
rm -rf node_modules/.vite

# Build artifacts
rm -rf dist

# Rebuild
npm run build
```

#### Step 5: Browser Cache
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

OR

1. DevTools (F12) → Application tab
2. Storage section → Clear storage
3. Click "Clear site data"

---

## 🗄️ Database Changes Not Appearing

### Supabase-Specific Issues

#### Check 1: Verify Data Actually Changed
```typescript
// Run in browser console:
const { data, error } = await supabase
  .from('your_table')
  .select('*')
  .limit(5);
console.log('Fresh data:', data);
```

#### Check 2: RLS Policies Blocking Access
- Go to Supabase Dashboard
- Check Table Editor - can you see the data there?
- Review RLS policies for the table
- Verify user authentication state

#### Check 3: Client-Side Caching
Some components might cache data. Add a force refresh:

```typescript
// Add a cache-busting parameter
const { data } = await supabase
  .from('videos')
  .select('*')
  .order('created_at', { ascending: false });

// Or force refresh with timestamp
const timestamp = Date.now();
```

#### Check 4: Real-time Subscriptions
If using Supabase real-time, subscriptions might be stale:
```typescript
// Unsubscribe and resubscribe
supabase.removeAllChannels();
// Then set up subscriptions again
```

#### Check 5: LocalStorage/SessionStorage
Clear stored data that might be cached:
```javascript
// In browser console:
localStorage.clear();
sessionStorage.clear();
location.reload();
```

---

## 🔧 Component State Issues

### React Component Not Re-rendering

#### Check 1: React DevTools
1. Install React DevTools browser extension
2. Inspect the component
3. Watch state/props as you make changes
4. Verify values are actually changing

#### Check 2: Memoization Blocking Updates
Look for:
- `React.memo()`
- `useMemo()`
- `useCallback()`

These might prevent re-renders if dependencies aren't set correctly.

#### Check 3: State Management
- Check Redux/Zustand store (if using)
- Verify actions are dispatching
- Check reducer is updating state

---

## 🚀 Vite-Specific Solutions

### HMR (Hot Module Replacement) Not Working

#### Solution 1: Enhanced Vite Config
Already applied in `vite.config.ts`:
```typescript
server: {
  hmr: {
    overlay: true,  // Show errors in browser
  },
  watch: {
    usePolling: true,  // Better file watching
  },
}
```

#### Solution 2: Check HMR Boundary
Some changes require full page reload:
- Environment variables changes (`.env`)
- Index.html changes
- Vite config changes
- Package.json changes

#### Solution 3: Restart Dev Server
Sometimes the server needs a fresh start:
```bash
# Kill any stuck processes
pkill -f vite

# The dev server will auto-restart (managed by system)
```

---

## 🌐 Network & CDN Issues

### If Using CDN (Not applicable to local dev, but good to know)

#### Clear CDN Cache
- Cloudflare: Purge Cache in dashboard
- Vercel: Redeploy
- Netlify: Clear cache and redeploy

---

## 🛡️ Prevention Strategies

### 1. Use Version Control
Always commit before making major changes:
```bash
git add .
git commit -m "Before preview troubleshooting"
```

### 2. Keep Dependencies Updated
```bash
npm update
npm outdated  # Check for outdated packages
```

### 3. Monitor DevTools Console
Keep browser DevTools open while developing:
- Errors appear immediately
- Network requests visible
- React component tree inspectable

### 4. Use Browser Extensions
- React DevTools
- Redux DevTools (if using Redux)
- Supabase DevTools (coming soon)

### 5. Environment Variables
After changing `.env` file:
1. Restart dev server
2. Hard refresh browser
3. Clear localStorage if storing env-dependent values

---

## 📋 Common Error Messages & Solutions

### Error: "Failed to fetch dynamically imported module"
**Solution:**
```bash
rm -rf node_modules/.vite dist
npm run build
# Hard refresh browser
```

### Error: "Vite HMR disconnected"
**Solution:**
- Dev server crashed or restarted
- Check terminal for errors
- Will auto-reconnect when server is back

### Error: "Cannot read property 'X' of undefined"
**Solution:**
- Check browser console for stack trace
- Data might not be loaded yet
- Add null checks or loading states

### Warning: "Some chunks are larger than 500 kB"
**Not a preview issue** - This is about build size optimization
- App still works fine
- Consider code splitting later

---

## 🆘 Still Not Working?

### Nuclear Option (Last Resort)
```bash
# 1. Clear everything
rm -rf node_modules/.vite dist node_modules package-lock.json

# 2. Reinstall
npm install

# 3. Rebuild
npm run build

# 4. Clear browser
# - Clear all browsing data
# - Restart browser
# - Try incognito mode

# 5. Restart computer
# Sometimes helps with file system watchers
```

### Debug Mode
```bash
# Run Vite with debug logging
DEBUG=vite:* npm run dev
```

### Check System Resources
- Is disk full?
- Is RAM maxed out?
- Are too many processes running?

---

## 📞 Getting Help

If nothing works, gather this info:

1. **Error messages** from:
   - Browser console (F12)
   - Terminal
   - Network tab

2. **Environment info**:
   ```bash
   node --version
   npm --version
   cat package.json | grep vite
   ```

3. **What you tried**:
   - List all troubleshooting steps attempted
   - When issue started
   - What changed before the issue

4. **Reproduction steps**:
   - Exact steps to trigger the issue
   - Expected vs actual behavior

---

## ✅ Prevention Checklist

- [ ] Keep DevTools open while developing
- [ ] Save files before expecting changes (Ctrl+S)
- [ ] Watch terminal for HMR messages
- [ ] Hard refresh after environment variable changes
- [ ] Clear cache when switching branches
- [ ] Commit frequently with git
- [ ] Run `npm run typecheck` periodically
- [ ] Update dependencies monthly
- [ ] Monitor bundle size
- [ ] Use React DevTools to inspect state

---

## 🎯 Quick Reference Commands

```bash
# Fix preview issues
./fix-preview.sh

# Clear Vite cache only
rm -rf node_modules/.vite

# Clear everything and rebuild
rm -rf node_modules/.vite dist && npm run build

# Check for TypeScript errors
npm run typecheck

# Full clean reinstall (nuclear option)
rm -rf node_modules package-lock.json && npm install

# Debug mode
DEBUG=vite:* npm run dev
```

---

## 📚 Related Documentation

- [Vite Troubleshooting Guide](https://vitejs.dev/guide/troubleshooting.html)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Supabase Docs](https://supabase.com/docs)
- [Browser DevTools Guide](https://developer.chrome.com/docs/devtools/)
