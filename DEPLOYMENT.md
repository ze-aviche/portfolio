# 🚀 Quick Deployment Guide

## The Fastest Way to Deploy (5 minutes)

### Step 1: Push to GitHub
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com/new)
2. Click "Continue with GitHub"
3. Authorize Vercel
4. Find and select your `portfolio` repo
5. Click "Import"
6. Vercel auto-detects Next.js settings ✓
7. Click "Deploy"

**That's it!** Your portfolio is live. 🎉

### Step 3 (Optional): Add Custom Domain
1. After deploy completes, click "Visit" to see live URL
2. Go to "Settings" → "Domains"
3. Add `admirableavinash.com` (or your domain)
4. Follow DNS instructions from your domain registrar
5. Wait 24-48 hours for propagation

---

## Alternative: Deploy Without GitHub

### Using Vercel CLI
```bash
npm install -g vercel
vercel login
cd portfolio
vercel
```

Follow the prompts, and your site will deploy instantly.

---

## Environment & Configuration

**No environment variables needed** for the default portfolio.

If you later add features:
- Vercel Dashboard → Settings → Environment Variables
- Add as needed
- Re-deploy automatically

---

## Common Issues & Fixes

### Issue: "Cannot find module @/components"
**Solution**: Check `tsconfig.json` - path alias is correctly set to `./`

### Issue: Styles not loading
**Solution**: Ensure `globals.css` is imported in `app/layout.tsx` ✓ (already done)

### Issue: Build fails locally
**Solution**: 
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Portfolio not updating after git push
**Solution**: Vercel auto-redeploys on push. Check:
1. Build Status: vercel.com → your project → Deployments
2. If failed, click to see error logs
3. Most common: Missing `package.json` dependency (re-run `npm install`)

---

## Next Steps After Deploy

1. ✅ Test on mobile (`⌘+K` in Chrome → "Responsive")
2. ✅ Share URL: `https://your-domain.vercel.app`
3. ✅ Add to resume/LinkedIn
4. ✅ Update projects as you build new ones (see `README.md`)

---

## Performance Tips

- Vercel uses Edge Network (distributed CDN) ✓ Fast globally
- Next.js ISR (Incremental Static Regeneration) ✓ Efficient updates
- Images optimized via `next/image` (if you add later)

---

## Customization Checklist

- [ ] Update email/phone in `components/Footer.tsx`
- [ ] Update GitHub/LinkedIn links in `components/Header.tsx`
- [ ] Verify all project links in `components/Projects.tsx`
- [ ] Update metrics in `components/Impact.tsx`
- [ ] Test on mobile before sharing

---

**Questions?** Check `README.md` for full documentation.

**Ready?** Let's deploy! 🚀
