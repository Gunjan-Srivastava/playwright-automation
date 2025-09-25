import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global setup...');
  
  // Create reports directories
  const fs = require('fs');
  const path = require('path');
  
  const dirs = ['reports/html', 'reports/json', 'reports/junit', 'screenshots', 'test-results'];
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Warm up the website - this helps with performance testing
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    console.log('🌐 Warming up the website...');
    await page.goto('https://rubicotech.in/');
    await page.waitForLoadState('networkidle');
    console.log('✅ Website is ready');
  } catch (error) {
    console.error('❌ Failed to warm up website:', error);
  } finally {
    await browser.close();
  }

  console.log('✅ Global setup completed');
}

export default globalSetup;