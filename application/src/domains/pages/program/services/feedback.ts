import type { ProgramSession } from '../model/schedule';

type FeedbackSession = { id: string; endsAt: string };

export class ProgramFeedback {
  static readonly reminderDurationMs = 30 * 60_000;

  static isEligible(session: Pick<ProgramSession, 'speakers'>): boolean {
    return Boolean(session.speakers?.length);
  }

  static sessionUrl(session: ProgramSession, projectId: string, timeZone: string): string | undefined {
    if (!this.isEligible(session)) return undefined;
    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(session.startsAt));
    return `https://openfeedback.io/${encodeURIComponent(projectId)}/${date}/${encodeURIComponent(session.id)}`;
  }

  static reminder<Session extends FeedbackSession>(
    sessions: readonly Session[],
    selectedIds: ReadonlySet<string>,
    dismissedIds: ReadonlySet<string>,
    now: Date
  ): Session | undefined {
    return sessions
      .filter((session) => {
        const elapsed = now.getTime() - Date.parse(session.endsAt);
        return (
          selectedIds.has(session.id) &&
          !dismissedIds.has(session.id) &&
          elapsed >= 0 &&
          elapsed < this.reminderDurationMs
        );
      })
      .sort((left, right) => Date.parse(right.endsAt) - Date.parse(left.endsAt) || left.id.localeCompare(right.id))[0];
  }

  static nextExpiry(sessions: readonly FeedbackSession[], now: Date): Date | null {
    const next = Math.min(
      ...sessions
        .map((session) => Date.parse(session.endsAt) + this.reminderDurationMs)
        .filter((time) => time > now.getTime())
    );
    return Number.isFinite(next) ? new Date(next) : null;
  }
}
