import { formatLikeCount, truncateText, toTitleCase } from '@utils/formatters';

describe('formatters', () => {
  describe('formatLikeCount', () => {
    it('returns raw number for counts under 1000', () => {
      expect(formatLikeCount(0)).toBe('0');
      expect(formatLikeCount(42)).toBe('42');
      expect(formatLikeCount(999)).toBe('999');
    });

    it('formats thousands with K suffix', () => {
      expect(formatLikeCount(1000)).toBe('1.0K');
      expect(formatLikeCount(1500)).toBe('1.5K');
      expect(formatLikeCount(999999)).toBe('1000.0K');
    });

    it('formats millions with M suffix', () => {
      expect(formatLikeCount(1_000_000)).toBe('1.0M');
      expect(formatLikeCount(2_500_000)).toBe('2.5M');
    });
  });

  describe('truncateText', () => {
    it('returns original string when under maxLength', () => {
      expect(truncateText('short', 10)).toBe('short');
      expect(truncateText('exactly10!', 10)).toBe('exactly10!');
    });

    it('truncates and appends ellipsis when over maxLength', () => {
      const result = truncateText('This is a very long title', 10);
      expect(result.length).toBeLessThanOrEqual(10);
      expect(result.endsWith('...')).toBe(true);
    });
  });

  describe('capitalizeFirst', () => {
    it('capitalizes the first character', () => {
      expect(toTitleCase('hello')).toBe('Hello');
      expect(toTitleCase('HELLO')).toBe('HELLO');
    });

    it('handles empty string', () => {
      expect(toTitleCase('')).toBe('');
    });
  });
});
