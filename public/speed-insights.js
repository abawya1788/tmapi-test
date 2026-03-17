// Import and inject Vercel Speed Insights
import { injectSpeedInsights } from '../node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights
// This will automatically track Core Web Vitals and performance metrics
injectSpeedInsights({
    // Enable debug mode in development
    debug: true,
    
    // Optional: Set a custom sample rate (1 = 100% of users)
    // sampleRate: 1,
    
    // Optional: Add a beforeSend middleware to modify or filter events
    // beforeSend: (event) => {
    //     console.log('Speed Insights event:', event);
    //     return event;
    // }
});

console.log('Vercel Speed Insights initialized');
