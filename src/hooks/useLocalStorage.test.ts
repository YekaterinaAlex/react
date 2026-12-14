import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { readFromStorage, useLocalStorage } from './useLocalStorage';

beforeEach(() => localStorage.clear());

describe('readFromStorage', () => {
  it('returns fallback when storage is empty', () => {
    expect(readFromStorage('key', [])).toEqual([]);
  });
  it('returns saved value', () => {
    localStorage.setItem('key', '[1,2]');
    expect(readFromStorage('key', [])).toEqual([1, 2]);
  });
  it('returns fallback for broken JSON', () => {
    localStorage.setItem('key', '{bad');
    expect(readFromStorage('key', [])).toEqual([]);
  });
});

describe('useLocalStorage', () => {
  it('saves value to localStorage', () => {
    renderHook(() => useLocalStorage('key', [1, 2]));
    expect(localStorage.getItem('key')).toBe('[1,2]');
  });
});
