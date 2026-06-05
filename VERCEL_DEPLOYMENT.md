# Vercel Deployment Guide

This codebase has been prepared for deployment on Vercel. Here's what was changed:

## ✅ Changes Made

### Cleaned Up Files & Directories
- ✅ Removed `.replit` configuration
- ✅ Removed `replit.md` documentation
- ✅ Removed `.agents/` directory (Replit-specific agent configs)
- ✅ Removed `scripts/` directory (Replit post-merge hooks)

### Updated Configuration Files
- ✅ **vite.config.ts**: Removed Replit-specific plugins
  - Removed `@replit/vite-plugin-runtime-error-modal`
  - Removed `@replit/vite-plugin-cartographer`
  - Removed `@replit/vite-plugin-dev-banner`
  - Made PORT and BASE_PATH optional with sensible defaults

- ✅ **vercel.json**: Created Vercel deployment configuration
  - Build command: `pnpm run build`
  - Output directory: `artifacts/orgaearth/dist/public`
  - Framework: Vite

- ✅ **package.json**: Removed Replit dependencies
  - Removed Replit vite plugins from devDependencies

## 🚀 Deploy to Vercel

### Option 1: Git Integration (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the configuration and deploy!

### Option 2: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## 📋 Pre-deployment Checklist

- [ ] All dependencies are installed: `pnpm install`
- [ ] Build passes locally: `pnpm run build`
- [ ] Environment variables are configured (if needed)
- [ ] Code is pushed to GitHub

## 🏗️ Project Structure

```
artifacts/
├── orgaearth/          ← Main React app (deployed to Vercel)
├── api-server/         ← Node.js API (optional, can deploy separately)
└── mockup-sandbox/     ← Component library (optional)

lib/
├── api-client-react/   ← Shared API client
├── api-spec/           ← OpenAPI specification
├── api-zod/           ← Shared Zod schemas
└── db/                ← Database schema definitions
```

## 🔧 Available Scripts

```bash
# Development
pnpm run dev        # Start dev server

# Production
pnpm run build      # Build the app
pnpm run serve      # Preview production build

# Type checking
pnpm run typecheck  # Check TypeScript types
```

## 📝 Notes

- The codebase uses **pnpm** as package manager
- Main app is built with **Vite + React + TailwindCSS**
- API uses **Express.js**
- Database uses **Drizzle ORM**

## 🆘 Troubleshooting

### Build fails with "Port/BasePath environment variables required"
- ✅ **FIXED**: Environment variables are now optional with sensible defaults

### Replit plugins not found
- ✅ **FIXED**: All Replit-specific plugins have been removed

### Missing dependencies
- Run `pnpm install` and `pnpm run build` locally first to verify everything works

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [Replit to Vercel Migration](https://vercel.com/docs/concepts/frameworks/create-react-app#migrating-from-other-platforms)
