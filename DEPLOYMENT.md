# ExITS Website - Deployment Guide

This guide covers various deployment options for the ExITS website.

---

## 🚀 Deployment Options

### 1. GitHub Pages (Free)

**Best for:** Simple hosting, version control integration

**Steps:**
```bash
# 1. Create a GitHub repository
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/exits-website.git
git push -u origin main

# 2. Enable GitHub Pages
# Go to: Settings → Pages → Source: main branch → Save
```

Your site will be live at: `https://yourusername.github.io/exits-website/`

**Custom Domain:**
- Add a `CNAME` file with your domain: `exits.ph`
- Configure DNS: Add CNAME record pointing to `yourusername.github.io`

---

### 2. Netlify (Free)

**Best for:** Automatic deployments, form handling, HTTPS

**Steps:**
1. Sign up at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Drag and drop your website folder
4. Your site is live instantly!

**OR with Git:**
1. Push code to GitHub
2. Connect Netlify to your GitHub repository
3. Auto-deploy on every push

**Form Integration:**
Add `netlify` attribute to your contact form in `Index.html`:
```html
<form id="contactForm" name="contact" method="POST" netlify>
```

**Custom Domain:**
- Add custom domain in Netlify dashboard
- Update DNS records as instructed

---

### 3. Vercel (Free)

**Best for:** Fast global CDN, automatic HTTPS

**Steps:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd "d:\ExITS Website"
vercel
```

Or use Vercel Dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy automatically

---

### 4. Traditional Web Hosting (Shared Hosting)

**Best for:** Full control, email hosting included

**Recommended Providers:**
- **Philippines:** Hosting.ph, WebHostingPilipinas
- **International:** Hostinger, SiteGround, Bluehost

**Steps:**
1. Purchase hosting plan
2. Use FTP/SFTP to upload files:
   ```
   Upload to: public_html/ or www/
   - Index.html
   - styles.css
   - script.js
   - README.md
   ```
3. Configure domain to point to hosting

**FTP Credentials:**
- Host: ftp.yourdomain.com
- Username: [provided by host]
- Password: [provided by host]
- Port: 21 or 22 (SFTP)

---

### 5. Firebase Hosting (Free Tier Available)

**Best for:** Google integration, backend services

**Steps:**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
cd "d:\ExITS Website"
firebase init hosting

# Configure:
# - Public directory: . (current directory)
# - Single-page app: No
# - Overwrite Index.html: No

# Deploy
firebase deploy
```

---

### 6. AWS S3 + CloudFront

**Best for:** Scalability, enterprise needs

**Steps:**
1. Create S3 bucket
2. Enable static website hosting
3. Upload files to bucket
4. Set bucket policy for public read
5. (Optional) Set up CloudFront for CDN
6. Configure Route 53 for custom domain

---

## 🔧 Pre-Deployment Checklist

### Required Updates:

#### 1. Update Contact Information
In `Index.html`:
- [ ] Email address (hello@exits.ph)
- [ ] Phone number (+63 912 345 6789)
- [ ] Physical address/location

#### 2. Update Meta Tags
In `Index.html` `<head>`:
- [ ] Update `og:url` with your actual domain
- [ ] Update `og:image` with actual image URL
- [ ] Update `twitter:image` with actual image URL

#### 3. Replace Placeholder Content
- [ ] Replace portfolio placeholder images
- [ ] Add real project screenshots
- [ ] Update testimonials with real client feedback
- [ ] Verify all statistics (100+ Projects, 50+ Clients, etc.)

#### 4. Configure Contact Form
Choose one option:

**Option A: Form Service (Recommended)**
- Use Formspree: https://formspree.io
  ```html
  <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  ```

**Option B: Backend Integration**
- Set up backend API (Node.js/PHP)
- Update `script.js` fetch URL

**Option C: mailto (Simple)**
- Use mailto link (not recommended for production)

#### 5. Analytics Setup
Add Google Analytics or similar:
```html
<!-- Add before </head> in Index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

#### 6. Favicon
Replace placeholder favicon with your actual logo:
```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

#### 7. Social Media Links
Update Schema.org structured data with real social media URLs

---

## 🔒 Security Best Practices

1. **HTTPS**: Ensure SSL certificate is active
2. **Headers**: Add security headers (if using server)
   ```
   X-Content-Type-Options: nosniff
   X-Frame-Options: SAMEORIGIN
   X-XSS-Protection: 1; mode=block
   Referrer-Policy: strict-origin-when-cross-origin
   ```
3. **Form Protection**: Add CAPTCHA for contact form
4. **Regular Updates**: Keep content and security patches current

---

## ⚡ Performance Optimization

### Before Deployment:

1. **Minify CSS/JS** (Optional)
   ```bash
   # Using npm packages
   npm install -g clean-css-cli uglify-js
   cleancss -o styles.min.css styles.css
   uglifyjs script.js -o script.min.js
   ```

2. **Optimize Images**
   - Compress portfolio images (use TinyPNG, ImageOptim)
   - Use modern formats (WebP with fallbacks)
   - Implement lazy loading

3. **Enable Caching**
   Add to `.htaccess` (if using Apache):
   ```apache
   <IfModule mod_expires.c>
     ExpiresActive On
     ExpiresByType text/css "access plus 1 year"
     ExpiresByType application/javascript "access plus 1 year"
     ExpiresByType image/svg+xml "access plus 1 year"
   </IfModule>
   ```

---

## 🧪 Testing Checklist

Before going live:

- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS, Android)
- [ ] Test all navigation links
- [ ] Test contact form submission
- [ ] Test theme toggle (light/dark mode)
- [ ] Test portfolio filtering and lightbox
- [ ] Verify all images load correctly
- [ ] Check page load speed (use PageSpeed Insights)
- [ ] Validate HTML (W3C Validator)
- [ ] Validate CSS (W3C CSS Validator)
- [ ] Check accessibility (WAVE, Lighthouse)
- [ ] Test with JavaScript disabled

---

## 📊 Monitoring

After deployment:

1. **Uptime Monitoring**
   - UptimeRobot (free)
   - Pingdom
   - StatusCake

2. **Analytics**
   - Google Analytics
   - Plausible Analytics
   - Fathom Analytics

3. **Error Tracking**
   - Sentry
   - Rollbar
   - LogRocket

---

## 🆘 Troubleshooting

### Common Issues:

**CSS/JS not loading:**
- Check file paths are correct
- Verify files are uploaded to server
- Check browser console for errors

**Images not displaying:**
- Ensure images are uploaded
- Check file paths and extensions
- Verify image URLs in HTML

**Form not working:**
- Verify form action URL
- Check backend configuration
- Test with browser console open

**Mobile menu not working:**
- Check JavaScript is loading
- Verify no JavaScript errors in console

---

## 📞 Support

Need help with deployment?
Contact us at **hello@exits.ph**

---

**Last Updated:** 2025-01-17
