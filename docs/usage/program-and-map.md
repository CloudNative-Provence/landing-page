# Programme and venue map

Open the [conference site](https://cloudnative-provence.fr), choose your language,
and select Programme or Venue map from the navigation. A browser with JavaScript
enabled supports saving sessions, sharing an agenda, and interactive map controls.

## Build your agenda

1. Browse the programme and filter by room or search for a session.
2. Open a session for its description and speaker profiles.
3. Save sessions to your agenda. Use "Share my schedule" to create a link or "Export to calendar" to download your selected sessions.

Your selection is stored in your browser and shared between the programme, map,
and other tabs on the same site. Use a share link to carry it to another browser
or device. If a shared agenda differs from your saved selection, the programme
asks which to keep. When browser storage is unavailable, selections last only
for the current document.

## Find a room

Select a room on the map or in the room picker to open its details and programme.
The map highlights destinations for your current saved sessions, or the next saved
sessions when none are running. A "Starts soon" reminder appears during the five
minutes before a saved session. The next-session shortcut opens its room or the
agenda when it has several destinations.

Choose "Session details" on a map session card to open its own view with the
description, format, language, and topics. This also works from "All sessions in
this space" and your saved agenda. "Back to sessions" returns to the list and its
scroll position. The panel keeps the same size, with Back, Close, and Save always
available while you read. "View in programme" opens the programme entry and
speaker profiles. Timetable updates preserve the session view and reading
position. The horizontal transition respects reduced motion.

The map starts in 2D on mobile and 3D on desktop. Use the "2D / 3D" switch to
change views. In 2D, tap a room or its label to open its details and scroll the
page normally. In 3D, drag to rotate or pinch to zoom; the zoom and reset controls
also adjust the view. Floor labels let mobile gestures reach the map. The room
picker stays available in both views.

Your choice stays active when resizing or rotating the device, and changing views
keeps your saved agenda. If 3D rendering is unavailable, the map returns to 2D and
disables the 3D option. Without JavaScript, the static map,
room labels, and programme link remain available.

## Give feedback

Use "Give feedback" on a talk's card or in its details, in the programme or venue
map, to open that session in OpenFeedback in a new tab. The action is disabled until the scheduled start,
enables automatically when the session starts, and becomes more prominent after
its scheduled end. Breaks and other entries without speakers have no feedback
action.

For 30 minutes after a saved talk ends, a dismissible reminder appears above the
programme filters. It asks whether you attended, since saving a talk does not
confirm attendance. It shows the most recently finished eligible saved talk and
remains available when live view hides that talk or other filters exclude it.
Fullscreen presentations hide the reminder with the programme controls.

Dismissing a reminder keeps the talk in your agenda. Dismissals are saved in your
browser for this event and synchronized across tabs. If browser storage is
unavailable, they last only for the current document. Opening OpenFeedback does
not dismiss the reminder or mark feedback as submitted.

The homepage shows a feedback invitation during the event. After the last
scheduled slot, feedback becomes its main action. These changes follow the
published schedule and your device's clock; they do not detect delays. Without
JavaScript, session buttons keep their state from the last site build. The
homepage's general feedback link remains available.

## Live view and fullscreen

Enable "Live view" on the programme to highlight current sessions and hide past ones.
Activity follows the published timetable and your device's clock; it does not detect
delays or unannounced room changes. Refresh the page to load a newly published schedule.

Use the fullscreen control on the programme or map for a display that fills the window.
A direct fullscreen link activates that layout immediately; interact with the page
to request browser fullscreen. If the browser declines, the map keeps its fullscreen
layout and the programme returns to its normal layout.

Use the exit button to leave either layout. Escape exits native browser fullscreen.
On the map, Escape returns from a session to its list, then closes the room panel
or picker before exiting the window-filling layout.

These query parameters can be combined:

| Page             | Parameter         | Effect                                              |
| ---------------- | ----------------- | --------------------------------------------------- |
| Programme        | `agenda=<token>`  | Opens the selection created by "Share my schedule". |
| Programme        | `live=true`       | Enables live view.                                  |
| Programme or map | `fullscreen=true` | Opens the fullscreen layout.                        |
| Map              | `room=<room-id>`  | Opens a room's details.                             |

For a wall display, use `/fr/programme?fullscreen=true&live=true` or
`/en/program?fullscreen=true&live=true` on the conference site.
