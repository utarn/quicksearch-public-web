# QuickSearch Documentation - Firebase Hosting

Static documentation website for QuickSearch, ready to deploy to Firebase Hosting.

## Features

- Light blue theme (default) with dark mode toggle
- Fully responsive design
- Bootstrap 5.3.3 (via CDN)
- 6 content pages + 404 error page
- Client-side theme persistence

## File Structure

```
static_web/
├── assets/
│   ├── css/
│   │   └── theme.css          # Custom theme styles
│   └── js/
│       └── theme.js           # Theme toggle functionality
├── 404.html                   # Custom 404 page
├── about.html                 # About QuickSearch
├── deployment.html            # Deployment guide
├── firebase.json              # Firebase hosting config
├── .firebaserc                # Firebase project config
├── .gitignore                 # Git ignore rules
├── index.html                 # Homepage
├── installation.html          # Installation guide
├── sdks.html                  # Client SDK documentation
└── usage.html                 # API usage guide
```

## Quick Deploy to Firebase

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

### 3. (Optional) Update Project ID

Edit `.firebaserc` to use your Firebase project ID:

```json
{
  "projects": {
    "default": "your-firebase-project-id"
  }
}
```

### 4. Initialize Firebase (if needed)

If this is a new Firebase project:

```bash
cd static_web
firebase init hosting
```

Select options:
- **What do you want to use as your public directory?** `.`
- **Configure as a single-page app?** **No** (we have multiple pages)
- **Set up automatic builds with GitHub?** Optional

### 5. Deploy

```bash
firebase deploy
```

Your site will be live at:
```
https://your-project-id.web.app
```

## Firebase Configuration

The `firebase.json` file includes:

- **Caching headers** for JS/CSS files (1 year)
- **Security headers** (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection)
- **SPA rewrite** for client-side routing (if needed)
- **No trailing slash** for cleaner URLs

### Cache Configuration

- **JS/CSS files**: Cached for 1 year (CDN handles cache invalidation via hash)
- **HTML files**: Not cached (served fresh)
- **Images/Assets**: Uses Firebase default caching

## Custom Domain (Optional)

### Add a Custom Domain

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Navigate to **Hosting**
4. Click **Add custom domain**
5. Follow the DNS setup instructions

### DNS Records

```
Type    Name    Value
A       @       192.0.2.1
A       @       192.0.2.2
CNAME   www     your-project-id.web.app
```

## Deployment Commands

```bash
# Deploy to production
firebase deploy

# Deploy to a specific site
firebase deploy --only hosting:your-site-name

# Preview deployment (non-destructive)
firebase hosting:channel:deploy preview-channel

# List deployments
firebase deploy --only hosting
```

## GitHub Actions CI/CD (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Deploy to Firebase
        uses: w9jds/firebase-action@master
        with:
          args: deploy --only hosting
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

Setup:
1. Create Firebase token: `firebase login:ci`
2. Add token as GitHub secret: `FIREBASE_TOKEN`

## Local Testing

### Option 1: Simple HTTP Server

```bash
cd static_web
python3 -m http.server 8080
# or
npx serve .
```

Visit: `http://localhost:8080`

### Option 2: Firebase Emulator

```bash
firebase serve
```

Visit: `http://localhost:5000`

## Performance Tips

1. **Images**: Optimize images before adding (use WebP format)
2. **CDN**: Bootstrap and icons are loaded from CDN
3. **Minification**: Consider minifying CSS/JS for production
4. **Compression**: Firebase automatically gzips all text files

## Monitoring

### View Hosting Dashboard

```bash
firebase open hosting
```

### Check Deployment Status

```bash
firebase deploy --only hosting --dry-run
```

## Rollback

If something goes wrong:

```bash
# View deployment history
firebase deployments:list

# Rollback to a previous version
firebase hosting:rollback
```

## Troubleshooting

### Build Fails

```bash
# Clean firebase cache
rm -rf .firebase

# Re-authenticate
firebase logout
firebase login

# Try again
firebase deploy
```

### 404 Errors

Check `firebase.json` - ensure `public` is set to `"."` (current directory).

### Theme Toggle Not Working

Ensure `assets/js/theme.js` is present and loaded after Bootstrap JS.

## License

Part of the QuickSearch project.
