#!/usr/bin/env npx ts-node

import { APIClient } from '../api/APIClient';
import { SwaggerAnalyzer } from '../api/utils/SwaggerAnalyzer';
import { getAPIConfig, getSwaggerURL } from '../api/config/api.config';
import * as fs from 'fs';
import * as path from 'path';

async function discoverAPI() {
  console.log('🚀 Starting API Discovery for thefreedomfight.org');
  console.log('=' .repeat(60));

  const environment = process.env.TEST_ENV || 'staging';
  console.log(`📍 Environment: ${environment}`);

  try {
    // Initialize API client and analyzer
    const config = getAPIConfig(environment);
    const apiClient = new APIClient(config.baseURL);
    const analyzer = new SwaggerAnalyzer(apiClient);

    console.log(`🔗 API Base URL: ${config.baseURL}`);
    console.log(`📋 Swagger URL: ${config.swaggerURL}`);

    // Step 1: Analyze Swagger specification
    console.log('\n🔍 Step 1: Analyzing Swagger Specification...');
    const analysis = await analyzer.loadAndAnalyzeSwagger(config.swaggerURL);
    
    console.log(`✅ API Title: ${analysis.info.title}`);
    console.log(`✅ API Version: ${analysis.info.version}`);
    console.log(`✅ Endpoints Found: ${analysis.endpoints.length}`);
    console.log(`✅ Schemas Found: ${Object.keys(analysis.schemas).length}`);

    // Step 2: Discover available endpoints
    console.log('\n🔍 Step 2: Discovering Available Endpoints...');
    const discoveredEndpoints = await analyzer.discoverAPIEndpoints(config.baseURL);
    console.log(`✅ Discovered Endpoints: ${discoveredEndpoints.length}`);

    // Step 3: Generate test cases
    console.log('\n🔍 Step 3: Generating Test Cases...');
    const testCases = analyzer.generateTestCases(analysis);
    console.log(`✅ Generated Test Cases: ${testCases.length}`);

    // Step 4: Create comprehensive report
    const report = {
      timestamp: new Date().toISOString(),
      environment,
      config: {
        baseURL: config.baseURL,
        swaggerURL: config.swaggerURL
      },
      analysis,
      discoveredEndpoints,
      testCases: testCases.slice(0, 20), // Limit for readability
      summary: {
        totalEndpoints: analysis.endpoints.length,
        authenticationEndpoints: analysis.endpoints.filter(ep => 
          ep.tags?.includes('Authentication') || ep.path.includes('/auth')
        ).length,
        protectedEndpoints: analysis.endpoints.filter(ep => 
          ep.security && ep.security.length > 0
        ).length,
        publicEndpoints: analysis.endpoints.filter(ep => 
          !ep.security || ep.security.length === 0
        ).length,
        schemasCount: Object.keys(analysis.schemas).length,
        securitySchemesCount: Object.keys(analysis.securitySchemes).length
      }
    };

    // Save report
    const reportsDir = path.join(process.cwd(), 'api', 'reports');
    await fs.promises.mkdir(reportsDir, { recursive: true });
    
    const reportFile = path.join(reportsDir, `api-discovery-${environment}-${Date.now()}.json`);
    await fs.promises.writeFile(reportFile, JSON.stringify(report, null, 2));

    console.log('\n📊 Discovery Summary:');
    console.log('=' .repeat(40));
    console.log(`Total Endpoints: ${report.summary.totalEndpoints}`);
    console.log(`Authentication Endpoints: ${report.summary.authenticationEndpoints}`);
    console.log(`Protected Endpoints: ${report.summary.protectedEndpoints}`);
    console.log(`Public Endpoints: ${report.summary.publicEndpoints}`);
    console.log(`Schemas: ${report.summary.schemasCount}`);
    console.log(`Security Schemes: ${report.summary.securitySchemesCount}`);
    console.log(`Generated Test Cases: ${testCases.length}`);
    console.log(`Discovered Endpoints: ${discoveredEndpoints.length}`);

    console.log(`\n📄 Full report saved to: ${reportFile}`);

    // Display some endpoint examples
    console.log('\n📡 Sample Endpoints:');
    analysis.endpoints.slice(0, 10).forEach(endpoint => {
      console.log(`  ${endpoint.method.toUpperCase().padEnd(6)} ${endpoint.path} - ${endpoint.summary || 'No summary'}`);
    });

    // Display security schemes
    if (Object.keys(analysis.securitySchemes).length > 0) {
      console.log('\n🔐 Security Schemes:');
      Object.entries(analysis.securitySchemes).forEach(([name, scheme]) => {
        console.log(`  ${name}: ${JSON.stringify(scheme)}`);
      });
    }

    console.log('\n✅ API Discovery completed successfully!');
    
  } catch (error) {
    console.error('\n❌ API Discovery failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  discoverAPI().catch(console.error);
}

export { discoverAPI };
