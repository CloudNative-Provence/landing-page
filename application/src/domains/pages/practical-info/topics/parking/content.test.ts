import { describe, expect, it, vi } from 'vitest';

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

import { mockedVenueReference } from '../test-constants';
import parkingEn from './en';
import parkingFr from './fr';

describe('parking topic content', () => {
  it('provides a structured parking guide in both locales', () => {
    const guideEn = parkingEn.parkingGuide;
    const guideFr = parkingFr.parkingGuide;

    expect(guideEn?.categories.map((category) => category.id)).toEqual(['venue', 'city-centre', 'park-and-ride']);
    expect(guideFr?.categories.map((category) => category.id)).toEqual(['venue', 'city-centre', 'park-and-ride']);

    expect(guideEn?.categories[0]?.options[0]?.name).toBe('Parking Carnot');
    expect(guideFr?.categories[0]?.options[0]?.name).toBe('Parking Carnot');

    expect(guideEn?.categories[0]?.badge).toBe('Under the congress centre');
    expect(guideFr?.categories[0]?.badge).toBe('Sous le centre des congrès');

    expect(guideEn?.tips.length).toBeGreaterThan(0);
    expect(guideFr?.tips.length).toBeGreaterThan(0);
    expect(guideEn?.notes.length).toBeGreaterThan(0);
    expect(guideFr?.notes.length).toBeGreaterThan(0);
  });

  it('provides the verified park-and-ride address, fare and Thursday hours in both locales', () => {
    const guideFr = parkingFr.parkingGuide;
    const guideEn = parkingEn.parkingGuide;
    const parkAndRideFr = guideFr.categories.find((category) => category.id === 'park-and-ride');
    const parkAndRideEn = guideEn.categories.find((category) => category.id === 'park-and-ride');

    for (const category of [parkAndRideFr, parkAndRideEn]) {
      const krypton = category?.options.find((option) => option.name === 'P+R Krypton');

      expect(krypton?.address).toBe("Avenue de l'Arc de Meyran, 13090 Aix-en-Provence");
      expect(new URL(krypton?.mapHref ?? '').searchParams.get('destination')).toContain('Krypton');
    }

    expect(parkAndRideFr?.description).toContain('3,50 €');
    expect(parkAndRideEn?.description).toContain('€3.50');
    expect(guideFr.notes.join(' ')).toContain('6 h 30 à 21 h');
    expect(guideEn.notes.join(' ')).toContain('6:30am to 9pm');
  });

  it('links to the official park-and-ride and parking resources in both locales', () => {
    const resourceHrefsEn = parkingEn.parkingGuide?.resources.map((resource) => resource.href) ?? [];
    const resourceHrefsFr = parkingFr.parkingGuide?.resources.map((resource) => resource.href) ?? [];

    for (const hrefs of [resourceHrefsEn, resourceHrefsFr]) {
      expect(hrefs.some((href) => href.includes('lametropolemobilite.fr/parking-relais/'))).toBe(true);
      expect(hrefs.some((href) => href.includes('aixenprovencetourism.com/acces-transports/parkings/'))).toBe(true);
      expect(hrefs.every((href) => href.startsWith('https://'))).toBe(true);
    }
  });

  it('keeps Parking Carnot as the closest option to the venue', () => {
    expect(parkingEn.content).toContain('Carnot');
    expect(parkingFr.content).toContain('Carnot');
  });

  it('uses venue-referenced map links for each parking option', () => {
    const parkingOptions = [
      ...(parkingEn.parkingGuide?.categories.flatMap((category) => category.options) ?? []),
      ...(parkingFr.parkingGuide?.categories.flatMap((category) => category.options) ?? []),
    ];

    expect(
      parkingOptions.every((option) => {
        const mapHref = new URL(option.mapHref);

        return (
          mapHref.origin === 'https://www.google.com' &&
          mapHref.pathname === '/maps/dir/' &&
          mapHref.searchParams.get('api') === '1' &&
          mapHref.searchParams.get('origin') === mockedVenueReference
        );
      })
    ).toBe(true);
  });
});
