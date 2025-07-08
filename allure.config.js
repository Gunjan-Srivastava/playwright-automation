module.exports = {
  // Allure configuration for Playwright
  reporter: [
    [
      'allure-playwright',
      {
        // Output directory for Allure results
        outputFolder: 'allure-results',
        
        // Enable detailed mode for more information
        detail: true,
        
        // Disable suite title modification
        suiteTitle: false,
        
        // Configure categories for test results
        categories: [
          {
            name: 'Ignored tests',
            matchedStatuses: ['skipped']
          },
          {
            name: 'Infrastructure problems',
            matchedStatuses: ['broken', 'failed'],
            messageRegex: /.*timeout.*/
          },
          {
            name: 'Outdated tests',
            matchedStatuses: ['broken'],
            traceRegex: /.*FileNotFound.*/
          },
          {
            name: 'Product defects',
            matchedStatuses: ['failed']
          },
          {
            name: 'Test defects',
            matchedStatuses: ['broken']
          }
        ],
        
        // Configure environment information
        environmentInfo: {
          'Test Environment': process.env.TEST_ENV || 'local',
          'Browser': process.env.BROWSER || 'chromium',
          'Node Version': process.version,
          'Platform': process.platform,
          'Base URL': process.env.BASE_URL || 'https://app.thefreedomfight.org'
        },
        
        // Configure links to issues and test management
        links: {
          issue: {
            urlTemplate: 'https://github.com/your-org/your-repo/issues/%s',
            nameTemplate: 'Issue #%s'
          },
          tms: {
            urlTemplate: 'https://your-tms.com/testcase/%s',
            nameTemplate: 'Test Case %s'
          }
        }
      }
    ]
  ]
};
