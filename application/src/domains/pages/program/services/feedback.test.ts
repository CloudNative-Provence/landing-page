import { describe, expect, it } from 'vitest';
import type { ProgramSession } from '../model/schedule';
import { ProgramFeedback } from './feedback';

const session: ProgramSession = {
  id: 'talk/1',
  title: 'A talk',
  description: '',
  startsAt: '2026-12-09T23:15:00Z',
  endsAt: '2026-12-09T23:45:00Z',
  speakers: [{ id: 'speaker', name: 'Alex' }],
  locations: [{ roomId: 'main' }],
};

describe('programme feedback', () => {
  it('links eligible talks using the event date and encoded source IDs, while excluding slots without speakers', () => {
    expect(ProgramFeedback.sessionUrl(session, 'event', 'Europe/Paris')).toBe(
      'https://openfeedback.io/event/2026-12-10/talk%2F1'
    );
    expect(ProgramFeedback.sessionUrl({ ...session, speakers: [] }, 'event', 'Europe/Paris')).toBeUndefined();
  });

  it.each([
    ['2026-12-09T23:44:59Z', false],
    ['2026-12-09T23:45:00Z', true],
    ['2026-12-10T00:14:59Z', true],
    ['2026-12-10T00:15:00Z', false],
  ])('limits the reminder to the 30 minutes after the scheduled end at %s', (time, visible) => {
    const reminder = ProgramFeedback.reminder([session], new Set([session.id]), new Set(), new Date(time));
    expect(Boolean(reminder)).toBe(visible);
  });

  it('chooses the most recently ended saved talk, ignoring dismissed, unsaved and invalid sessions', () => {
    const older = { ...session, id: 'older', endsAt: '2026-12-09T23:40:00Z' };
    const dismissed = { ...session, id: 'dismissed', endsAt: '2026-12-09T23:49:00Z' };
    const unsaved = { ...session, id: 'unsaved', endsAt: '2026-12-09T23:50:00Z' };
    const invalid = { ...session, id: 'invalid', endsAt: 'invalid' };
    expect(
      ProgramFeedback.reminder(
        [older, dismissed, session, unsaved, invalid],
        new Set([session.id, older.id, dismissed.id, invalid.id]),
        new Set([dismissed.id]),
        new Date('2026-12-09T23:50:00Z')
      )?.id
    ).toBe(session.id);
  });
});
