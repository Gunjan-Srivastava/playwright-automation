# Jenkins Setup Guide for Playwright Automation

This guide will help you set up Jenkins to run your Playwright automation tests with Allure reporting.

## Prerequisites

1. **Jenkins Server** with the following plugins installed:
   - NodeJS Plugin
   - Allure Plugin
   - HTML Publisher Plugin
   - JUnit Plugin
   - Pipeline Plugin
   - Git Plugin

2. **System Requirements**:
   - Java 11 or higher
   - Node.js 18 or higher
   - Git

## Jenkins Configuration

### 1. Install Required Plugins

Go to **Manage Jenkins > Manage Plugins** and install:

```
- Allure Jenkins Plugin
- NodeJS Plugin  
- HTML Publisher Plugin
- JUnit Plugin
- Pipeline: Stage View Plugin
```

### 2. Configure NodeJS

1. Go to **Manage Jenkins > Global Tool Configuration**
2. In the **NodeJS** section, click **Add NodeJS**
3. Configure:
   - Name: `Node18`
   - Version: `18.x.x`
   - Global npm packages: `playwright @playwright/test allure-commandline`

### 3. Configure Allure

1. Go to **Manage Jenkins > Global Tool Configuration**
2. In the **Allure Commandline** section, click **Add Allure Commandline**
3. Configure:
   - Name: `Allure`
   - Install automatically: Check this
   - Version: Latest available

### 4. Create Jenkins Job

#### Option A: Pipeline Job (Recommended)

1. Create **New Item > Pipeline**
2. In **Pipeline** section:
   - Definition: `Pipeline script from SCM`
   - SCM: `Git`
   - Repository URL: Your repository URL
   - Script Path: `Jenkinsfile`

#### Option B: Freestyle Job

1. Create **New Item > Freestyle Project**
2. Configure:
   - **Source Code Management**: Git with your repository URL
   - **Build Environment**: Provide Node & npm bin/ folder to PATH
   - **Build Steps**: Execute shell script (see commands below)
   - **Post-build Actions**: 
     - Publish HTML reports
     - Allure Report
     - Publish JUnit test result report

### 5. Build Steps for Freestyle Job

```bash
# Install dependencies
npm ci
npx playwright install

# Run tests with Allure reporting
npm run clean:reports
npx playwright test --reporter=allure-playwright,junit,html

# Generate Allure report
allure generate allure-results --clean -o allure-report
```

## Environment Variables

Set the following environment variables in Jenkins:

```
NODE_ENV=test
CI=true
PLAYWRIGHT_BROWSERS_PATH=/var/jenkins_home/browsers
```

## Post-Build Actions Configuration

### Allure Report
- Path: `allure-results`
- Advanced Settings:
  - Include Properties: false
  - Report build policy: Always

### HTML Publisher
- HTML directory to archive: `playwright-report`
- Index page: `index.html`
- Report name: `Playwright Test Report`

### JUnit Report
- Test report XMLs: `test-results/junit-report.xml`

## Jenkins Pipeline Parameters

The pipeline supports the following parameters:

- **BROWSER**: Choose browser (chromium, firefox, webkit, all)
- **TEST_ENV**: Environment (staging, production)
- **HEADED_MODE**: Run tests in headed mode (true/false)
- **TEST_GREP**: Filter tests by pattern

## Triggering Builds

### Automatic Triggers

Add to your Jenkinsfile or configure in Jenkins UI:

```groovy
triggers {
    // Poll SCM every 5 minutes
    pollSCM('H/5 * * * *')
    
    // Build daily at 2 AM
    cron('0 2 * * *')
    
    // Webhook trigger (requires webhook configuration)
    githubPush()
}
```

### Manual Triggers

1. Go to your Jenkins job
2. Click **Build with Parameters**
3. Select desired options
4. Click **Build**

## Viewing Reports

After build completion:

1. **Allure Report**: Click on "Allure Report" in the build sidebar
2. **HTML Report**: Click on "Playwright Test Report" in the build sidebar
3. **Test Results**: View in the build overview or "Test Results" section

## Troubleshooting

### Common Issues

1. **Browser Installation Fails**:
   ```bash
   # Add to build script
   export PLAYWRIGHT_BROWSERS_PATH=/var/jenkins_home/browsers
   npx playwright install --with-deps
   ```

2. **Permission Issues**:
   ```bash
   # Ensure Jenkins user has proper permissions
   sudo usermod -a -G docker jenkins
   ```

3. **Memory Issues**:
   ```bash
   # Limit parallel workers
   npx playwright test --workers=1
   ```

### Debug Mode

To debug tests in Jenkins:

1. Set `HEADED_MODE` parameter to `true`
2. Add `--debug` flag to playwright command
3. Check console output and screenshots

## Notifications

### Slack Integration

Add to Jenkinsfile:

```groovy
post {
    always {
        slackSend(
            channel: '#qa-automation',
            message: "Test Results: ${currentBuild.result}\\nBuild: ${env.BUILD_URL}"
        )
    }
}
```

### Email Notifications

```groovy
post {
    failure {
        emailext(
            subject: "Test Execution Failed - Build ${env.BUILD_NUMBER}",
            body: "Test execution failed. Check reports for details: ${env.BUILD_URL}",
            to: "qa-team@company.com"
        )
    }
}
```

## Performance Optimization

1. **Use Docker agents** for consistent environments
2. **Cache node_modules** between builds
3. **Run tests in parallel** across multiple agents
4. **Use build matrices** for different browser combinations

## Security Considerations

1. **Store sensitive data** in Jenkins credentials
2. **Use environment variables** for configuration
3. **Restrict job permissions** appropriately
4. **Enable audit logs** for compliance
