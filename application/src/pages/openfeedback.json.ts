import { SITE } from 'astrowind:config';
import eventLogoUrl from '~/assets/images/logos/logo-kcd-provence-primary.svg?url';
import { eventMeta } from '~/domains/event/config/event';
import programSchedule from '~/domains/pages/program/content/schedule';
import { assertScheduleMatchesEvent } from '~/domains/pages/program/model/event-date';
import { OpenFeedbackExporter } from '~/domains/pages/program/services/openfeedback-exporter';

export const GET = () => {
  assertScheduleMatchesEvent(programSchedule, eventMeta);

  return Response.json(OpenFeedbackExporter.build(programSchedule, new URL(eventLogoUrl, SITE.site).href));
};
