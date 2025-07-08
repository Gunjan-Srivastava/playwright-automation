// Test data type definitions

export interface User {
  id: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role?: 'user' | 'admin' | 'moderator';
  isActive?: boolean;
}

export interface InvalidUser {
  id: string;
  email: string;
  password: string;
  expectedError: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  expectedError?: string;
}

export interface RegistrationForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  agreeToTerms?: boolean;
  expectedError?: string;
}

export interface TestEnvironment {
  name: 'staging' | 'production' | 'development';
  baseUrl: string;
  apiUrl: string;
  credentials: {
    admin: User;
    user: User;
  };
}

export interface BrowserConfig {
  name: 'chromium' | 'firefox' | 'webkit';
  viewport: {
    width: number;
    height: number;
  };
  isMobile?: boolean;
}

export interface TestConfiguration {
  environment: TestEnvironment;
  browser: BrowserConfig;
  timeout: number;
  retries: number;
}
