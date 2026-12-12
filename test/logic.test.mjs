import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateContrastRatio,
  validateSubmission,
  DEFAULT_PROJECTS,
  UI_CHECKLIST_ITEMS,
} from '../app.js';

test('calculateContrastRatio computes exact WCAG ratios for theme tokens', () => {
  assert.equal(calculateContrastRatio('#0F172A', '#FFFFFF'), 17.85);
  assert.equal(calculateContrastRatio('#FFFFFF', '#0F766E'), 5.47);
  assert.equal(calculateContrastRatio('#000000', '#FFFFFF'), 21);
});

test('calculateContrastRatio throws helpful error on invalid hex input', () => {
  assert.throws(
    () => calculateContrastRatio('blue', '#FFFFFF'),
    /Enter two 6-digit hex colors/
  );
});

test('validateSubmission rejects missing or invalid inputs with actionable messages', () => {
  const res = validateSubmission({
    title: 'Hi',
    event: 'AB',
    repoUrl: 'http://example.com/not-github',
    demoUrl: 'ftp://bad',
    summary: 'Too short',
  });

  assert.equal(res.valid, false);
  assert.match(res.errors.title, /4 and 60 characters/);
  assert.match(res.errors.event, /at least 3 characters/);
  assert.match(res.errors.repoUrl, /https:\/\/github\.com/);
  assert.match(res.errors.demoUrl, /must start with https:\/\//);
  assert.match(res.errors.summary, /at least 20 characters/);
});

test('validateSubmission accepts a complete valid submission', () => {
  const res = validateSubmission({
    title: 'SprintBoard Hackathon Readiness',
    event: 'HackIndia UI/UX Skill',
    repoUrl: 'https://github.com/satanic47/sprintboard-hackathon-ui',
    demoUrl: '',
    summary: 'Helps builders verify visual hierarchy, contrast, and error states before submitting.',
  });

  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('default projects and checklist cover all 7 UI/UX lessons', () => {
  assert.equal(DEFAULT_PROJECTS.length, 3);
  assert.equal(UI_CHECKLIST_ITEMS.length, 7);
});
