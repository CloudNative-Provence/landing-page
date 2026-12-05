import type { ProgramRoom, ProgramSession } from '../model/schedule';
import { ProgramFeedback } from './feedback';
import { mergeSharedProgramSessions } from './shared-sessions';

interface OpenFeedbackSession {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  trackTitle: string;
  speakers: string[];
  tags: readonly string[];
  hideInFeedback: boolean;
}

interface OpenFeedbackSpeaker {
  id: string;
  name: string;
  photoUrl: string;
  company?: string;
  socials?: { name: string; link: string }[];
}

interface OpenFeedbackData {
  sessions: Record<string, OpenFeedbackSession>;
  speakers: Record<string, OpenFeedbackSpeaker>;
}

export class OpenFeedbackExporter {
  static build(
    schedule: { rooms: readonly ProgramRoom[]; sessions: readonly ProgramSession[] },
    fallbackPhotoUrl: string
  ): OpenFeedbackData {
    const rooms = new Map(schedule.rooms.map((room) => [room.id, room.label]));
    const speakers = new Map<string, OpenFeedbackSpeaker>();
    const sessions = mergeSharedProgramSessions(schedule.sessions).map((session): [string, OpenFeedbackSession] => {
      const location = session.locations.find(({ role }) => role === 'main') ?? session.locations[0];
      const trackTitle = rooms.get(location?.roomId);
      if (!trackTitle) {
        throw new Error(`OpenFeedback session "${session.id}" must reference a known programme room.`);
      }

      for (const speaker of session.speakers ?? []) {
        speakers.set(speaker.id, {
          id: speaker.id,
          name: speaker.name,
          photoUrl: speaker.picture || fallbackPhotoUrl,
          company: speaker.company,
          socials: speaker.socialLinks?.map((link) => ({ name: new URL(link).hostname, link })),
        });
      }

      return [
        session.id,
        {
          id: session.id,
          title: session.title,
          startTime: session.startsAt,
          endTime: session.endsAt,
          trackTitle,
          speakers: session.speakers?.map(({ id }) => id) ?? [],
          tags: session.tags ?? [],
          hideInFeedback: !ProgramFeedback.isEligible(session),
        },
      ];
    });

    return { sessions: Object.fromEntries(sessions), speakers: Object.fromEntries(speakers) };
  }
}
