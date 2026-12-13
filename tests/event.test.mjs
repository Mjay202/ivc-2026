import assert from 'node:assert/strict';
import test from 'node:test';
import { countdown, event, flyerCaption, httpUrl } from '../src/data/event.ts';

test('countdown opens at midnight in Lagos while UTC is still on 23 December', () => {
  assert.equal(new Date(event.start).toISOString(), '2026-12-23T23:00:00.000Z');
  assert.deepEqual(countdown(Date.parse('2026-12-22T21:57:56Z')), {
    state: 'upcoming',
    units: [1, 1, 2, 4],
  });
  assert.equal(event.arrivalDay, 24);
  assert.equal(event.durationDays, 8);
  assert.match(event.dates, /24[–-]31 December 2026/);
  assert.deepEqual(countdown(Date.parse(event.start) - 1), { state: 'upcoming', units: [0, 0, 0, 1] });
  assert.deepEqual(countdown(Date.parse(event.start)), { state: 'underway' });
});

test('event remains underway through the end of 31 December in Lagos', () => {
  assert.deepEqual(countdown(Date.parse('2026-12-31T22:59:59.999Z')), { state: 'underway' });
  assert.deepEqual(countdown(Date.parse('2026-12-31T23:00:00.000Z')), { state: 'ended' });
});

test('registration destinations accept web URLs and omit unpublished or unsupported values', () => {
  assert.equal(httpUrl(''), undefined);
  assert.equal(httpUrl('[INSERT_OFFICIAL_REGISTRATION_URL]'), undefined);
  assert.equal(httpUrl('javascript:alert(1)'), undefined);
  assert.equal(httpUrl('https://example.org/registration'), 'https://example.org/registration');
});


test('flyer captions link directly to the studio on the hosted page', () => {
  assert.match(flyerCaption('https://example.org/ivc/'), /https:\/\/example\.org\/ivc\/#create-flyer/);
});

test('flyer captions prefer the configured public URL and reject invalid overrides', () => {
  assert.match(flyerCaption('https://preview.example.org/', 'https://ivc.example.org/'), /https:\/\/ivc\.example\.org\/#create-flyer/);
  assert.match(flyerCaption('https://preview.example.org/', 'javascript:alert(1)'), /https:\/\/preview\.example\.org\/#create-flyer/);
});
