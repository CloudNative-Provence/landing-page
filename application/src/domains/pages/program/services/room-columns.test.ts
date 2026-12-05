import { describe, expect, it } from 'vitest';
import type { ProgramRoom, ProgramSession } from '../model/schedule';
import { ProgramRoomColumns } from './room-columns';
import { mergeSharedProgramSessions } from './shared-sessions';

describe('programme room columns', () => {
  const rooms: ProgramRoom[] = [
    { id: 'room-b', label: 'Second room', accent: 'blue', kind: 'conference' },
    { id: 'unused', label: 'Unused room', accent: 'blue', kind: 'conference' },
    { id: 'foyer', label: 'Foyer', accent: 'orange', kind: 'hallway' },
    { id: 'room-a', label: 'First room', accent: 'purple', kind: 'conference' },
  ];
  const session: ProgramSession = {
    id: 'talk',
    title: 'A talk',
    description: '',
    startsAt: '2026-12-10T09:00:00+01:00',
    endsAt: '2026-12-10T10:00:00+01:00',
    locations: [{ roomId: 'room-a' }],
  };

  it('places active hallway rooms first, keeps conference order and spans shared destinations', () => {
    const shared = {
      ...session,
      locations: [
        { roomId: 'room-a', role: 'main' as const },
        { roomId: 'room-b', role: 'broadcast' as const },
      ],
    };
    const layout = ProgramRoomColumns.build(
      rooms,
      mergeSharedProgramSessions([shared, { ...session, id: 'coffee', locations: [{ roomId: 'foyer' }] }])
    );
    expect(layout.columns.map((column) => column.roomIds)).toEqual([['foyer'], ['room-b'], ['room-a']]);
    expect(layout.slots.find(({ slot }) => slot.key === shared.id)?.columnIds).toEqual(['room-b', 'room-a']);
  });

  it('preserves overlapping hallway activity times and saved IDs within one cell', () => {
    const lunch: ProgramSession = {
      id: 'lunch',
      title: 'Lunch',
      description: '',
      startsAt: '2026-12-10T12:00:00+01:00',
      endsAt: '2026-12-10T13:00:00+01:00',
      locations: [{ roomId: 'hallway' }],
    };
    const networking = { ...lunch, id: 'networking', title: 'Networking', endsAt: '2026-12-10T13:30:00+01:00' };
    const grouped = ProgramRoomColumns.build(
      [{ id: 'hallway', label: 'Hallway', accent: 'orange', kind: 'hallway' }],
      mergeSharedProgramSessions([lunch, networking])
    );
    expect(grouped.slots).toHaveLength(1);
    expect(grouped.slots[0]).toMatchObject({
      columnIds: ['hallway'],
      slot: {
        startsAt: lunch.startsAt,
        endsAt: networking.endsAt,
        sessions: [
          { id: 'lunch', endsAt: lunch.endsAt },
          { id: 'networking', endsAt: networking.endsAt },
        ],
      },
    });
  });

  it('orders cells while keeping simultaneous rooms and touching time intervals separate', () => {
    const later = { ...session, id: 'later', startsAt: session.endsAt, endsAt: '2026-12-10T10:30:00+01:00' };
    const simultaneous = { ...session, id: 'simultaneous', locations: [{ roomId: 'room-b' }] };
    const layout = ProgramRoomColumns.build(rooms, mergeSharedProgramSessions([later, simultaneous, session]));
    expect(layout.slots.map(({ columnIds, slot }) => ({ columnIds, ids: slot.sessions.map(({ id }) => id) }))).toEqual([
      { columnIds: ['room-a'], ids: ['talk'] },
      { columnIds: ['room-b'], ids: ['simultaneous'] },
      { columnIds: ['room-a'], ids: ['later'] },
    ]);
  });
});
