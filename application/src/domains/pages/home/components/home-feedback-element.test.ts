import { afterEach, expect, it, vi } from 'vitest';
import { AppClock } from '~/shared/time/app-clock';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('updates the homepage at event boundaries and clock changes, and releases timers and listeners', async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-10T07:59:59Z'));
  vi.stubGlobal(
    'HTMLElement',
    class {
      dataset: Record<string, string> = {};
    }
  );
  vi.stubGlobal('customElements', { get: () => undefined, define: vi.fn() });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { hidden: false }));
  const { HomeFeedbackElement } = await import('./home-feedback-element');
  const element = new HomeFeedbackElement();
  Object.assign(element.dataset, {
    enabled: 'true',
    startsAt: String(Date.parse('2026-12-10T08:00:00Z')),
    endsAt: String(Date.parse('2026-12-10T17:00:00Z')),
  });
  element.connectedCallback();
  expect(element.dataset.phase).toBe('before');
  vi.advanceTimersByTime(1_100);
  expect(element.dataset.phase).toBe('during');
  vi.advanceTimersByTime(9 * 60 * 60_000);
  expect(element.dataset.phase).toBe('after');
  expect(vi.getTimerCount()).toBe(0);

  vi.setSystemTime(new Date('2026-12-10T12:00:00Z'));
  window.dispatchEvent(new Event(AppClock.changeEvent));
  expect(element.dataset.phase).toBe('during');
  Object.defineProperty(document, 'hidden', { value: true, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
  expect(vi.getTimerCount()).toBe(0);
  Object.defineProperty(document, 'hidden', { value: false, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
  expect(vi.getTimerCount()).toBe(1);
  element.disconnectedCallback();
  expect(vi.getTimerCount()).toBe(0);
  vi.setSystemTime(new Date('2026-12-11T12:00:00Z'));
  window.dispatchEvent(new Event(AppClock.changeEvent));
  expect(element.dataset.phase).toBe('during');
});
