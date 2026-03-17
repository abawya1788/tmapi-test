# Vercel Speed Insights Setup

This document describes the Vercel Speed Insights configuration for this project.

## What is Vercel Speed Insights?

Vercel Speed Insights is a performance monitoring tool that tracks Core Web Vitals and other performance metrics for your web application. It provides real-time analytics about how your site performs for actual users.

## Installation

The `@vercel/speed-insights` package has been installed:

```bash
npm install @vercel/speed-insights
```

## Implementation

Since this is a PHP-based project, we've implemented Speed Insights using the HTML5 integration method:

### Files Modified/Created:

1. **public/index.html** - Main HTML page with Speed Insights integration
   - Added the Speed Insights script tags at the bottom of the page
   - The script automatically tracks Core Web Vitals (LCP, FID, CLS, FCP, TTFB)

2. **vercel.json** - Vercel configuration for routing and deployment
   - Configured routing to serve the HTML page and PHP scripts
   - Set up proper build configuration for static files and PHP functions

3. **package.json** - Updated with Speed Insights dependency

### Integration Code:

The following script tags are added to the HTML page:

```html
<script>
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
</script>
<script defer src="/_vercel/speed-insights/script.js"></script>
```

## How It Works

1. When users visit the site, the Speed Insights script automatically loads
2. It measures Core Web Vitals:
   - **LCP (Largest Contentful Paint)** - Loading performance
   - **FID (First Input Delay)** - Interactivity
   - **CLS (Cumulative Layout Shift)** - Visual stability
   - **FCP (First Contentful Paint)** - Time to first paint
   - **TTFB (Time to First Byte)** - Server response time

3. Data is sent to Vercel's analytics dashboard
4. You can view performance metrics in your Vercel project dashboard under the "Speed Insights" tab

## Accessing Analytics

After deploying to Vercel:

1. Go to your Vercel project dashboard
2. Navigate to the "Speed Insights" tab
3. View real-time performance metrics and Core Web Vitals scores

## Testing Locally

To test locally with Vercel CLI:

```bash
npm run dev
# or
vercel dev
```

## Deployment

Deploy to Vercel using:

```bash
vercel --prod
```

The Speed Insights will automatically start collecting data once deployed.

## Documentation Reference

For more information, refer to the official documentation:
- [Vercel Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart)
- [Core Web Vitals](https://web.dev/vitals/)

## Notes

- Speed Insights data collection only works on production deployments
- The tracking script is served from Vercel's CDN at runtime
- No personal data is collected; only performance metrics
- Free tier includes up to 100 data points per day
