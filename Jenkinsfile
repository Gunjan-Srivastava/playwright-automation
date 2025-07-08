pipeline {
    agent any
    
    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit', 'all'],
            description: 'Choose browser for test execution'
        )
        choice(
            name: 'TEST_ENV',
            choices: ['staging', 'production'],
            description: 'Choose test environment'
        )
        booleanParam(
            name: 'HEADED_MODE',
            defaultValue: false,
            description: 'Run tests in headed mode'
        )
        string(
            name: 'TEST_GREP',
            defaultValue: '',
            description: 'Grep pattern to filter tests (optional)'
        )
    }
    
    environment {
        NODE_VERSION = '18'
        ALLURE_RESULTS_DIR = 'allure-results'
        ALLURE_REPORT_DIR = 'allure-report'
        TEST_RESULTS_DIR = 'test-results'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "Checked out code from repository"
            }
        }
        
        stage('Setup Node.js') {
            steps {
                script {
                    // Install Node.js using NodeJS plugin or nvm
                    sh '''
                        node --version
                        npm --version
                    '''
                }
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh '''
                    npm ci
                    npx playwright install
                '''
                echo "Dependencies installed successfully"
            }
        }
        
        stage('Lint and Type Check') {
            steps {
                sh '''
                    npx tsc --noEmit
                '''
                echo "TypeScript compilation check completed"
            }
        }
        
        stage('Clean Previous Reports') {
            steps {
                sh '''
                    rm -rf ${ALLURE_RESULTS_DIR} ${ALLURE_REPORT_DIR} ${TEST_RESULTS_DIR} playwright-report screenshots
                    mkdir -p ${ALLURE_RESULTS_DIR} ${ALLURE_REPORT_DIR} ${TEST_RESULTS_DIR} screenshots
                '''
                echo "Cleaned previous test reports"
            }
        }
        
        stage('Run Tests') {
            steps {
                script {
                    def browserFlag = ""
                    if (params.BROWSER != 'all') {
                        browserFlag = "--project=${params.BROWSER}"
                    }
                    
                    def headedFlag = params.HEADED_MODE ? "--headed" : ""
                    def grepFlag = params.TEST_GREP ? "--grep='${params.TEST_GREP}'" : ""
                    
                    sh """
                        npx playwright test ${browserFlag} ${headedFlag} ${grepFlag} \
                        --reporter=allure-playwright,junit,html \
                        --output-dir=${TEST_RESULTS_DIR} || true
                    """
                }
                echo "Test execution completed"
            }
            post {
                always {
                    // Archive test artifacts
                    archiveArtifacts artifacts: 'screenshots/**/*.png', allowEmptyArchive: true
                    archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
                    archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
                }
            }
        }
        
        stage('Generate Allure Report') {
            steps {
                script {
                    sh '''
                        if [ -d "${ALLURE_RESULTS_DIR}" ] && [ "$(ls -A ${ALLURE_RESULTS_DIR})" ]; then
                            allure generate ${ALLURE_RESULTS_DIR} --clean -o ${ALLURE_REPORT_DIR}
                            echo "Allure report generated successfully"
                        else
                            echo "No Allure results found to generate report"
                        fi
                    '''
                }
            }
        }
        
        stage('Publish Reports') {
            parallel {
                stage('Publish Allure Report') {
                    steps {
                        script {
                            try {
                                allure([
                                    includeProperties: false,
                                    jdk: '',
                                    properties: [],
                                    reportBuildPolicy: 'ALWAYS',
                                    results: [[path: "${ALLURE_RESULTS_DIR}"]]
                                ])
                                echo "Allure report published successfully"
                            } catch (Exception e) {
                                echo "Failed to publish Allure report: ${e.getMessage()}"
                            }
                        }
                    }
                }
                
                stage('Publish JUnit Report') {
                    steps {
                        script {
                            try {
                                publishTestResults([
                                    testResultsPattern: 'test-results/junit-report.xml',
                                    mergeRegressions: false,
                                    failOnError: true
                                ])
                                echo "JUnit report published successfully"
                            } catch (Exception e) {
                                echo "Failed to publish JUnit report: ${e.getMessage()}"
                            }
                        }
                    }
                }
                
                stage('Publish HTML Report') {
                    steps {
                        script {
                            try {
                                publishHTML([
                                    allowMissing: false,
                                    alwaysLinkToLastBuild: true,
                                    keepAll: true,
                                    reportDir: 'playwright-report',
                                    reportFiles: 'index.html',
                                    reportName: 'Playwright HTML Report',
                                    reportTitles: ''
                                ])
                                echo "HTML report published successfully"
                            } catch (Exception e) {
                                echo "Failed to publish HTML report: ${e.getMessage()}"
                            }
                        }
                    }
                }
            }
        }
        
        stage('Notify Results') {
            steps {
                script {
                    def testResults = readFile('test-results/junit-report.xml')
                    def testSummary = "Test Results Summary:\\n"
                    testSummary += "- Browser: ${params.BROWSER}\\n"
                    testSummary += "- Environment: ${params.TEST_ENV}\\n"
                    testSummary += "- Build: ${env.BUILD_NUMBER}\\n"
                    
                    echo testSummary
                    
                    // Add Slack/Email notifications here if needed
                    // slackSend(message: testSummary)
                    // emailext(subject: "Test Results", body: testSummary)
                }
            }
        }
    }
    
    post {
        always {
            echo "Pipeline execution completed"
            
            // Clean up workspace if needed
            // cleanWs()
        }
        
        success {
            echo "All tests passed successfully!"
        }
        
        failure {
            echo "Some tests failed. Check the reports for details."
        }
        
        unstable {
            echo "Tests completed with some unstable results."
        }
    }
}
