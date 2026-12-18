# Programme maintenance

For attendee controls and share links, see the [usage guide](../usage/program-and-map.md).

## Import the schedule

Keep session edits in Conference Hall. Set `CONFERENCE_HALL_API_KEY` in your shell,
then run from the repository root:

```bash
make fetch-schedule
```

The [CLI](../../scripts/fetch-schedule/cli.mjs) reads the event ID from
`event.cfp.submissionUrl` in [`config.yaml`](../../application/src/config.yaml)
and fetches Conference Hall's `/api/v1/event/:event/schedule` export. It regenerates
[`schedule.ts`](../../application/src/domains/pages/program/content/schedule.ts),
shared by both locales. Review the resulting diff before committing it.

The importer preserves source titles, descriptions, speakers, session IDs, times,
and entries without a talk proposal. Empty or invalid responses fail before the
existing file is replaced. All published days and session boundaries must fall on
the same calendar date as `event.startsAt` in `event.timeZone`; the page also checks
this during generation.
If validation fails, correct the event configuration or Conference Hall schedule
and rerun the import. Do not patch the generated file to bypass validation.

The [scheduled workflow](../../.github/workflows/fetch-schedule.yml) uses the same
importer. Both entrypoints use Node's built-in TypeScript support to load the
shared date validator and session groups. See [CI and deployment](ci.md).

## OpenFeedback JSON

Every site build generates `application/dist/openfeedback.json` from the same
imported schedule as the programme. After deployment, configure your OpenFeedback
event with the **JSON URL** data source and
`https://cloudnative-provence.fr/openfeedback.json`. Use the URL source to receive
updates; uploading a JSON file creates a separate copy.

Run `make fetch-schedule`, review the schedule change, then build and deploy as
usual. The daily schedule workflow follows the same path through its update pull
request and deployment. The JSON changes when the updated site is deployed;
Conference Hall edits alone do not change the public file. OpenFeedback caches
the fetched data while its page is open, so reload it after deployment. Hosting
and browser caches can delay updates further.

The [endpoint](../../application/src/pages/openfeedback.json.ts) validates the
configured event date and delegates to the
[exporter](../../application/src/domains/pages/program/services/openfeedback-exporter.ts).
It follows OpenFeedback's
[JSON model](https://github.com/HugoGresse/open-feedback/blob/main/src/admin/project/setupTypeForms/jsonmodel.json):

- `sessions` and `speakers` are objects keyed by their source IDs. Titles and
  schedule times can change without changing those IDs.
- Shared sessions use the programme's existing merge rules and canonical source
  ID. Broadcasts appear once, with the main room as `trackTitle`; other sessions
  use their first room. Unknown or missing rooms fail generation.
- Timestamps retain their timezone offsets. Tags and speaker references come
  directly from the schedule.
- Entries without speakers stay in the JSON with `hideInFeedback: true`.
- Speaker profiles include names, photos, companies, and social links when
  available. Missing photos use the event logo, because OpenFeedback's setup
  validator requires an HTTP(S) photo URL.

The file is public and requires no API key. GitHub Pages supplies the CORS header
needed by OpenFeedback's browser fetch. If hosting changes, allow cross-origin
GET requests to this file. Keep generated output in `application/dist/`; do not
maintain a separate copy in `application/public/`.

## Feedback prompts

Configure `event.feedback.projectId` and `event.feedback.url` in
[`config.yaml`](../../application/src/config.yaml). The project ID builds direct
OpenFeedback links from the canonical session ID and its date in the event
timezone. The URL is the general feedback link used on the homepage. Removing
`event.feedback` disables the prompts without removing the JSON export.

[`ProgramFeedback`](../../application/src/domains/pages/program/services/feedback.ts)
shares the export's speaker-based eligibility rule. Programme and map card/details links have
no `href` and are marked disabled until the scheduled start. The existing clock
refresh enables both links at the start, highlights them after the scheduled end,
and handles reminder expiration. The map passes the configured project ID to its
controller and uses `AppClock` for room cards and the open session view, including
clock rewinds. Programme initial HTML uses build time; without JavaScript,
disabled links stay disabled until a later site build is loaded.

The programme offers the most recently ended saved talk for 30 minutes.
Reminders sit outside the filtered timetable and are hidden in fullscreen mode.

Dismissals reuse the ID store under `cnp-program-feedback-dismissed:<projectId>`
with canonical session aliases, cross-tab updates, and the same in-memory
fallback as the agenda. A link click does not indicate submission or dismiss a
reminder. No OpenFeedback account, vote data, or attendance tracking is needed.

The [homepage component](../../application/src/domains/pages/home/components/HomeFeedback.astro)
shows the invitation from `event.startsAt` until the last imported slot ends,
then promotes feedback to the hero's primary action. It updates in an open tab
and on visibility resume using the shared application clock. The initial HTML
uses build time; a general feedback link remains available without JavaScript.

## Rooms and session identity

Each published track becomes one logical programme room. Session assignments use
`locations: [{ roomId, role? }]`; physical venue bindings belong to the
[venue-map domain](venue-map.md).

[`program-rooms.mjs`](../../scripts/fetch-schedule/program-rooms.mjs) supplies room
metadata, including the main room and Hallway. Matching sessions published in every
conference room receive `main` and `broadcast` locations. Hallway stays independent
with one logical location. Track assignment determines location, regardless of a
session's title or format.

The timetable aligns room columns at shared time boundaries and recalculates after
filtering. Matching sessions across all conference rooms render once; source IDs
remain valid when sessions are merged. The small-screen view is chronological.
Session descriptions and speaker biographies render Markdown.

[`ProgramSelectionCodec`](../../application/src/domains/pages/program/services/selection-codec.ts)
generates compressed ID-based share tokens that tolerate changes in schedule order.
[`ProgramSelectionStore`](../../application/src/domains/pages/program/services/selection-store.ts)
persists IDs under `cnp-program-selection`, normalizes merged aliases, and notifies
the document and other tabs. If storage fails, it retains selection in memory for
the document. UI consumers must unsubscribe on disconnect. The programme resolves
conflicts between a shared link and a saved agenda.

Fullscreen URL handling lives in
[`shared/url/fullscreen-view.ts`](../../application/src/shared/url/fullscreen-view.ts).

## Preview an event time

With `make start` running, use the browser console:

```js
devClock.set("2026-12-10T09:20:00+01:00");
devClock.now();
devClock.reset();
```

Choose a date from the configured event. Supply `Z` or an explicit timezone offset.
The clock keeps ticking, persists in localStorage, and synchronizes across tabs on
the same origin. If storage is blocked, it lasts only for the current document.
`reset()` removes the override and restores real time.

The DEV indicator shows time in the event's timezone. Click its timestamp to edit
it; nonexistent daylight-saving times are rejected and repeated autumn times use
their first occurrence. Map activity, saved-session highlights, event-day navigation,
countdown, feedback prompts, and programme live view refresh on changes. Enable `?live=true` to inspect
live programme badges.

The helper and indicator are development-only. They affect the browser application
clock, leaving native `Date`, configured event dates, and server-rendered content
unchanged. The implementation lives in [`shared/time/`](../../application/src/shared/time/).

## Validation

Run `npm --prefix application run test:schedule` for importer changes. Programme
tests are colocated under its `model/`, `services/`, and `components/` directories.
Run `make build` after changing the event configuration or imported schedule.

Behaviour tests use small synthetic schedules and explicit times. Pass fixtures
to services directly; when a module imports the generated schedule, mock that
module locally in its test. Keep room ordering, overlaps, broadcasts, saved aliases,
and reminder boundaries covered without assuming a particular published keynote,
room list, speaker, or session count. Reuse existing fixture coverage instead of
duplicating it with assertions against current event content.

The importer and build validate the actual schedule against the configured event.
A valid publication update should not require editing unit-test expectations.
