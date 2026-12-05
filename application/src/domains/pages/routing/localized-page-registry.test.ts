import { describe, expect, it, vi } from 'vitest';

vi.mock('~/domains/pages/program/content/schedule', () => ({
  default: {
    rooms: [{ id: 'test-room', label: 'Test room', accent: 'blue' }],
    sessions: [
      {
        id: 'test-session',
        title: 'Test session',
        description: '',
        startsAt: '2026-12-10T10:00:00+01:00',
        endsAt: '2026-12-10T11:00:00+01:00',
        locations: [{ roomId: 'test-room' }],
        speakers: [{ id: 'test-speaker', name: 'Test speaker' }],
      },
    ],
  },
}));

vi.mock('astrowind:config', () => ({
  EVENT: {
    startsAt: '2026-12-10T09:00:00+01:00',
    timeZone: 'Europe/Paris',
    city: 'Aix-en-Provence',
    place: 'Palais des Congrès',
    cfp: {
      opensAt: '2026-05-15T00:00:00+02:00',
      closesAt: '2026-07-16T00:00:00+02:00',
      speakersNotifiedAt: '2026-09-01T00:00:00+02:00',
      submissionUrl: 'https://conference-hall.io/cloud-native-provence-2026',
    },
  },
}));

vi.mock('~/pages/about/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/brand-guidelines/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/contact/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/practical-info/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/privacy/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/program/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/speakers/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/sponsoring/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/terms/_content.astro', () => ({ default: {} }));
vi.mock('~/pages/venue-map/_content.astro', () => ({ default: {} }));

import { routeSlugs } from '~/i18n/routes';

import { LocalizedPageRegistry } from './localized-page-registry';

describe('LocalizedPageRegistry', () => {
  it('covers every localized route key', () => {
    expect(LocalizedPageRegistry.getRouteKeys()).toEqual(Object.keys(routeSlugs));
  });

  it('resolves program page content for the requested locale', () => {
    const pageDefinition = LocalizedPageRegistry.resolve('program', 'fr');

    expect(pageDefinition.layout).toBe('page');
    expect(pageDefinition.metadata.title).toBe('Programme');
    expect(pageDefinition.props.hero).toMatchObject({ title: 'Préparez votre journée à KCD Provence' });
  });

  it('resolves practical information content for the requested locale', () => {
    const pageDefinition = LocalizedPageRegistry.resolve('practical-info', 'fr');

    expect(pageDefinition.layout).toBe('page');
    expect(pageDefinition.metadata.title).toBe('Infos pratiques');
    expect(pageDefinition.props.title).toBe('Les infos pratiques pour votre journée en Provence');
  });

  it('resolves speakers content for the requested locale', () => {
    const pageDefinition = LocalizedPageRegistry.resolve('speakers', 'en');

    expect(pageDefinition.layout).toBe('page');
    expect(pageDefinition.metadata.title).toBe('Speakers');
    expect(pageDefinition.props.speakers).toMatchObject([{ id: 'test-speaker', name: 'Test speaker' }]);
  });

  it.each([
    { lang: 'fr' as const, title: 'Plan du lieu' },
    { lang: 'en' as const, title: 'Venue map' },
  ])('resolves the venue map in $lang within the shared page layout', ({ lang, title }) => {
    const pageDefinition = LocalizedPageRegistry.resolve('venue-map', lang);

    expect(pageDefinition.layout).toBe('page');
    expect(pageDefinition.metadata.title).toBe(title);
    expect(pageDefinition.props.lang).toBe(lang);
    expect('metadata' in pageDefinition.props).toBe(false);
  });

  it('resolves standalone pages without duplicating metadata in props', () => {
    const pageDefinition = LocalizedPageRegistry.resolve('brand-guidelines', 'en');

    expect(pageDefinition.layout).toBe('standalone');
    expect(pageDefinition.metadata.title).toBe('Brand Guidelines - Cloud Native Provence');
    expect('metadata' in pageDefinition.props).toBe(false);
  });
});
