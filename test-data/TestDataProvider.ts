import fs from 'fs';
import path from 'path';
import { User, InvalidUser, ContactForm, RegistrationForm } from './types';

export class TestDataProvider {
  static readJSONData<T>(fileName: string): T {
    const filePath = path.resolve(__dirname, fileName);
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  }

  static getUsers(): User[] {
    const { validUsers } = this.readJSONData<{ validUsers: User[] }>('users.json');
    return validUsers;
  }

  static getInvalidUsers(): InvalidUser[] {
    const { invalidUsers } = this.readJSONData<{ invalidUsers: InvalidUser[] }>('users.json');
    return invalidUsers;
  }

  static getContactFormValidData(): ContactForm[] {
    const { valid } = this.readJSONData<{ valid: ContactForm[] }>('forms.json').contactForm;
    return valid;
  }

  static getContactFormInvalidData(): ContactForm[] {
    const { invalid } = this.readJSONData<{ invalid: ContactForm[] }>('forms.json').contactForm;
    return invalid;
  }

  static getRegistrationFormValidData(): RegistrationForm {
    return this.readJSONData<{ valid: RegistrationForm }>('forms.json').registrationForm.valid;
  }

  static getRegistrationFormInvalidData(): Record<string, RegistrationForm> {
    return this.readJSONData<{ invalid: Record<string, RegistrationForm> }>('forms.json').registrationForm.invalid;
  }
}
