# Firebase Hosting Deployment Guide

Quick step-by-step guide to deploy QuickSearch documentation to Firebase Hosting.

## Prerequisites

- Node.js and npm installed
- Firebase account (free tier works)
- Google account for Firebase authentication

## Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

## Step 2: Login to Firebase

```bash
firebase login
```

This will open a browser window to authenticate with your Google account.

## Step 2.5: Configure Google OAuth (Optional)

QuickSearch supports Google Sign-In for authentication. To enable this feature:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new OAuth 2.0 client ID or use existing one:
   - Application type: Web application
   - Name: QuickSearch
   - Authorized redirect URIs: `https://your-domain.com/api/auth/callback/google`
3. Copy the Client ID and Client Secret
4. Add these to your QuickSearch `.env` file:

```bash
# Google OAuth Configuration
NUXT_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
NUXT_GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Note:** Replace the sample values above with your own Google OAuth credentials if you've set them up. The sample values are provided for demonstration purposes.

## Step 3: Configure Project ID

Edit `.firebaserc` to use your Firebase project ID:

```json
{
  "projects": {
    "default": "your-firebase-project-id"
  }
}
```

### Create a New Firebase Project (if needed)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **Add project**
3. Enter project name: `quicksearch-docs` (or your preferred name)
4. Follow the setup wizard
5. Copy the project ID and update `.firebaserc`

## Step 4: Deploy

```bash
cd static_web
firebase deploy
```

That's it! Your site will be live at:
```
https://your-project-id.web.app
```

## Deploy to Preview Channel

Test changes before production:

```bash
firebase hosting:channel:deploy preview
```

Preview URL: `https://your-project-id--preview.web.app`

## Common Commands

```bash
# Deploy to production
firebase deploy

# Deploy hosting only
firebase deploy --only hosting

# List deployments
firebase deployments:list

# Rollback to previous version
firebase hosting:rollback

# Open hosting dashboard
firebase open hosting

# Serve locally for testing
firebase serve
```

## Custom Domain (Optional)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project → **Hosting**
3. Click **Add custom domain**
4. Enter your domain (e.g., `docs.quicksearch.io`)
5. Add DNS records:

```
Type    Name    Value
A       @       192.0.2.1
A       @       192.0.2.2
CNAME   www     your-project-id.web.app
```

## GitHub Actions CI/CD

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

### Setup GitHub Secret

1. Generate Firebase token: `firebase login:ci`
2. Go to GitHub repo → **Settings** → **Secrets**
3. Add secret named `FIREBASE_TOKEN`
4. Paste the token value

## Troubleshooting

### Permission Denied

```bash
firebase logout
firebase login
```

### Project Not Found

Make sure `.firebaserc` has the correct project ID, or create the project in Firebase Console first.

### Build Fails

```bash
# Clean cache
rm -rf .firebase

# Redeploy
firebase deploy
```

### Local Testing

```bash
# Option 1: Firebase emulator
firebase serve

# Option 2: Simple HTTP server
python3 -m http.server 8080

# Option 3: serve package
npx serve .
```

## File Structure

```
static_web/
├── firebase.json          # Hosting config
├── .firebaserc            # Project ID config
├── .gitignore             # Git ignore
├── 404.html               # Error page
├── index.html             # Homepage
├── about.html
├── installation.html
├── deployment.html
├── usage.html
├── sdks.html
└── assets/
    ├── css/theme.css
    └── js/theme.js
```

## Firebase Configuration

The `firebase.json` includes:

- **Public directory**: Current directory (`.`)
- **Cache headers**: 1 year for JS/CSS files
- **Security headers**: XSS protection, content type options
- **Rewrites**: SPA-friendly routing

## Pricing

Firebase Hosting free tier includes:
- 10 GB/month storage
- 10 GB/month transfer
- Perfect for documentation sites

Paid tier (Pay-as-you-go):
- $0.026/GB stored
- $0.15/GB transferred

## Support

- [Firebase Hosting Docs](https://firebase.google.com/docs/hosting)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
