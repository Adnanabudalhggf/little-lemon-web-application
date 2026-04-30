import { describe, expect, it } from 'vitest';
import { fetchAPI, submitAPI } from '../api.js';

describe('booking API helpers', () => {
  it('returns available times for a valid date', () => {
    const times = fetchAPI('2026-05-22');
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it('submits booking only when required fields exist', () => {
    expect(submitAPI({ date: '2026-05-22', time: '19:00', guests: '4', firstName: 'Sara', lastName: 'Ahmed', email: 'sara@example.com' })).toBe(true);
    expect(submitAPI({ date: '2026-05-22' })).toBe(false);
  });
});
