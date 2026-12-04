import { describe, expect, it } from 'vitest';
import type { ProgramRoom, ProgramSession, ProgramSpeaker } from '../model/schedule';
import { OpenFeedbackExporter } from './openfeedback-exporter';

const rooms: ProgramRoom[] = [
  { id: 'main', label: 'Amphithéâtre', accent: '' },
  { id: 'second', label: 'Salle Milhaud', accent: '' },
];
const speaker: ProgramSpeaker = {
  id: 'speaker-1',
  name: 'Camille',
  picture: 'https://example.com/camille.jpg',
  company: 'Example',
  socialLinks: ['https://github.com/camille'],
};
const session: ProgramSession = {
  id: 'talk-1',
  title: 'Kubernetes in production',
  description: 'A talk',
  startsAt: '2026-12-10T09:15:00+01:00',
  endsAt: '2026-12-10T09:45:00+01:00',
  locations: [{ roomId: 'main' }],
  speakers: [speaker],
  tags: ['Cloud', 'en'],
};
const fallbackPhotoUrl = 'https://example.com/event-logo.svg';

describe('OpenFeedback export', () => {
  it('exports keyed sessions and speaker references with source IDs, offsets, rooms and public profiles', () => {
    const result = OpenFeedbackExporter.build({ rooms, sessions: [session] }, fallbackPhotoUrl);

    expect(result).toEqual({
      sessions: {
        'talk-1': {
          id: 'talk-1',
          title: 'Kubernetes in production',
          startTime: '2026-12-10T09:15:00+01:00',
          endTime: '2026-12-10T09:45:00+01:00',
          trackTitle: 'Amphithéâtre',
          speakers: ['speaker-1'],
          tags: ['Cloud', 'en'],
          hideInFeedback: false,
        },
      },
      speakers: {
        'speaker-1': {
          id: 'speaker-1',
          name: 'Camille',
          photoUrl: 'https://example.com/camille.jpg',
          company: 'Example',
          socials: [{ name: 'github.com', link: 'https://github.com/camille' }],
        },
      },
    });

    const updated = OpenFeedbackExporter.build(
      { rooms, sessions: [{ ...session, title: 'Updated title', startsAt: '2026-12-10T09:20:00+01:00' }] },
      fallbackPhotoUrl
    );
    expect(Object.keys(updated.sessions)).toEqual(['talk-1']);
    expect(updated.sessions['talk-1']).toMatchObject({
      title: 'Updated title',
      startTime: '2026-12-10T09:20:00+01:00',
    });
  });

  it('exports a broadcast once in its main room and shares speakers across separate talks', () => {
    const broadcast: ProgramSession = {
      ...session,
      locations: [
        { roomId: 'second', role: 'broadcast' },
        { roomId: 'main', role: 'main' },
      ],
    };
    const result = OpenFeedbackExporter.build(
      {
        rooms,
        sessions: [
          { ...broadcast, id: 'talk-2' },
          broadcast,
          { ...session, id: 'talk-3', title: 'Another talk', locations: [{ roomId: 'second' }] },
        ],
      },
      fallbackPhotoUrl
    );

    expect(Object.keys(result.sessions).sort()).toEqual(['talk-1', 'talk-3']);
    expect(result.sessions['talk-1'].trackTitle).toBe('Amphithéâtre');
    expect(result.sessions['talk-3'].trackTitle).toBe('Salle Milhaud');
    expect(Object.keys(result.speakers)).toEqual(['speaker-1']);
  });

  it('hides entries without speakers and supplies a usable photo URL for speakers without a portrait', () => {
    const result = OpenFeedbackExporter.build(
      {
        rooms,
        sessions: [
          { ...session, speakers: [{ id: 'speaker-2', name: 'Alex' }] },
          { ...session, id: 'break', title: 'Coffee', speakers: undefined, tags: undefined },
        ],
      },
      fallbackPhotoUrl
    );

    expect(result.sessions.break).toMatchObject({ speakers: [], tags: [], hideInFeedback: true });
    expect(result.sessions['talk-1']).toMatchObject({ speakers: ['speaker-2'], hideInFeedback: false });
    expect(result.speakers['speaker-2'].photoUrl).toBe(fallbackPhotoUrl);
  });

  it.each(['unknown', undefined])('rejects sessions without a known room: %s', (roomId) => {
    expect(() =>
      OpenFeedbackExporter.build(
        { rooms, sessions: [{ ...session, locations: roomId ? [{ roomId }] : [] }] },
        fallbackPhotoUrl
      )
    ).toThrow('must reference a known programme room');
  });
});
