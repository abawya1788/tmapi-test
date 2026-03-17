# Vercel Speed Insights Setup Guide

This project has been configured with **Vercel Speed Insights** to track Core Web Vitals and performance metrics.

## 📦 What Was Installed

- **Package**: `@vercel/speed-insights@2.0.0`
- **Installation Method**: npm
- **Lock File**: `package-lock.json` (updated)

## 📁 Files Created/Modified

### Created Files:
1. **`public/index.html`** - Main HTML page with Speed Insights integration
2. **`public/speed-insights.js`** - JavaScript module that initializes Speed Insights
3. **`vercel.json`** - Vercel configuration for proper static file serving
4. **`package.json`** - Updated with proper scripts and configuration
5. **`SPEED_INSIGHTS_SETUP.md`** - This documentation file

### Modified Files:
- **`package.json`** - Added `@vercel/speed-insights` dependency, updated scripts
- **`package-lock.json`** - Generated/updated with new dependencies

## 🚀 How It Works

The Speed Insights integration uses the vanilla JavaScript injection method:

1. **`public/speed-insights.js`** imports the `injectSpeedInsights` function from the package
2. The function creates a `<script>` tag that loads the Speed Insights tracking script
3. The script automatically tracks Core Web Vitals (LCP, FID, CLS) and other performance metrics
4. Data is sent to Vercel's Speed Insights dashboard when deployed on Vercel

## 🔧 Configuration

The Speed Insights is configured with the following options in `public/speed-insights.js`:

```javascript
injectSpeedInsights({
    debug: true,           // Enable debug logging
    // sampleRate: 1,      // Track 100% of users (default)
    // beforeSend: (event) => event  // Optional middleware
});
```

### Available Options:

- **`debug`**: Enable debug logging in development (default: true in dev, false in prod)
- **`sampleRate`**: Percentage of users to track (0-1, default: 1)
- **`route`**: Manual route override for SPA routing
- **`beforeSend`**: Middleware function to modify or filter events before sending
- **`dsn`**: Data Source Name for self-hosted setups
- **`scriptSrc`**: Custom script source URL
- **`endpoint`**: Custom endpoint for sending vitals data

## 📊 Metrics Tracked

Speed Insights automatically tracks:

- **LCP (Largest Contentful Paint)**: Loading performance
- **FID (First Input Delay)**: Interactivity
- **CLS (Cumulative Layout Shift)**: Visual stability
- **TTFB (Time to First Byte)**: Server response time
- **FCP (First Contentful Paint)**: Perceived load speed
- **INP (Interaction to Next Paint)**: Responsiveness

## 🌐 Deployment

### Deploy to Vercel:

1. **Enable Speed Insights in Vercel Dashboard**:
   - Go to your project in Vercel Dashboard
   - Navigate to Settings → Speed Insights
   - Click "Enable Speed Insights"

2. **Deploy your project**:
   ```bash
   git add .
   git commit -m "Add Vercel Speed Insights"
   git push
   ```

3. **View Analytics**:
   - After deployment, visit your project's Speed Insights tab in Vercel Dashboard
   - You'll see real-time performance data from your users

### Local Development:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# The site will be available at http://localhost:3000
```

**Note**: Speed Insights does **not** collect data in development mode. You must deploy to Vercel to see actual data.

## 🔍 Verification

To verify the installation is working:

1. **Check the HTML**: Open `public/index.html` and verify the script tag:
   ```html
   <script type="module" src="/speed-insights.js"></script>
   ```

2. **Check Browser Console**: After deploying, open your site and check the browser console:
   - You should see: `Vercel Speed Insights initialized`
   - In production, you'll see the Speed Insights script loaded

3. **Check Network Tab**: Look for requests to:
   - `/_vercel/speed-insights/script.js`
   - `/_vercel/speed-insights/vitals` (when vitals are reported)

## 📚 Additional Resources

- [Official Vercel Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Speed Insights Quickstart Guide](https://vercel.com/docs/speed-insights/quickstart)
- [Package Documentation](https://vercel.com/docs/speed-insights/package)
- [Core Web Vitals Guide](https://web.dev/vitals/)

## 🛠️ Troubleshooting

### Speed Insights not showing data?

1. Make sure Speed Insights is enabled in your Vercel project settings
2. Verify you're viewing data from the production deployment (not preview)
3. Check that you're not using ad blockers or privacy extensions that might block analytics
4. Wait a few minutes after deployment for data to start appearing

### Script not loading?

1. Check browser console for errors
2. Verify the Speed Insights script is properly referenced in `index.html`
3. Make sure `vercel.json` is properly configured to serve static files

### Need to customize tracking?

Edit `public/speed-insights.js` to add custom configuration:

```javascript
injectSpeedInsights({
    debug: true,
    sampleRate: 0.5, // Track only 50% of users
    beforeSend: (event) => {
        // Filter or modify events before sending
        console.log('Speed Insights event:', event);
        return event; // Return null to cancel the event
    }
});
```

## ✅ Success Checklist

- [x] `@vercel/speed-insights` package installed
- [x] `public/speed-insights.js` created with initialization code
- [x] `public/index.html` includes the Speed Insights script
- [x] `package.json` updated with proper configuration
- [x] `package-lock.json` updated
- [x] `vercel.json` configured for static file serving
- [ ] Speed Insights enabled in Vercel Dashboard
- [ ] Project deployed to Vercel
- [ ] Verified data appearing in Speed Insights dashboard

---

**Created**: March 17, 2026
**Package Version**: @vercel/speed-insights@2.0.0
