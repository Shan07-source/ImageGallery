import {
  isValidEmail,
  isValidPhone,
  isValidPassword,
  isValidName,
} from '@utils/validators';

describe('validators', () => {
  // Name
  describe('isValidName', () => {
    it('accepts names with 2+ characters', () => {
      expect(isValidName('Jo')).toBe(true);
      expect(isValidName('Jane Doe')).toBe(true);
    });

    it('rejects names under 2 characters', () => {
      expect(isValidName('J')).toBe(false);
      expect(isValidName('')).toBe(false);
      expect(isValidName(' ')).toBe(false);
    });
  });

  // Email
  describe('isValidEmail', () => {
    it('accepts standard email formats', () => {
      expect(isValidEmail('user@example.com')).toBe(true);
      expect(isValidEmail('user.name+tag@domain.co.uk')).toBe(true);
      expect(isValidEmail('USER@DOMAIN.COM')).toBe(true);
    });

    it('rejects malformed emails', () => {
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('notanemail')).toBe(false);
      expect(isValidEmail('missing@tld')).toBe(false);
      expect(isValidEmail('@nodomain.com')).toBe(false);
      expect(isValidEmail('spaces in@email.com')).toBe(false);
    });
  });

  // Phone
  describe('isValidPhone', () => {
    it('accepts exactly 10 digits', () => {
      expect(isValidPhone('1234567890')).toBe(true);
      expect(isValidPhone('0000000000')).toBe(true);
    });

    it('rejects non-10-digit strings', () => {
      expect(isValidPhone('123456789')).toBe(false); // 9 digits
      expect(isValidPhone('12345678901')).toBe(false); // 11 digits
      expect(isValidPhone('123-456-7890')).toBe(false); // contains dashes
      expect(isValidPhone('123abc7890')).toBe(false); // contains letters
      expect(isValidPhone('')).toBe(false);
    });
  });

  // Password
  describe('isValidPassword', () => {
    it('accepts passwords meeting all requirements', () => {
      expect(isValidPassword('Password1')).toBe(true);
      expect(isValidPassword('abc12345')).toBe(true);
    });

    it('rejects passwords missing letters', () => {
      expect(isValidPassword('12345678')).toBe(false);
    });

    it('rejects passwords missing numbers', () => {
      expect(isValidPassword('abcdefgh')).toBe(false);
    });

    it('rejects passwords under 8 characters', () => {
      expect(isValidPassword('Abc1234')).toBe(false);
    });
  });
});
