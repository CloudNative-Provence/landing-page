# ADR 0005: Sponsor publication after signature

Status: Accepted

Date: 2026-12-02

## Context

The site previously displayed only sponsors marked `Payé` in the sponsor tracker.
The event organizer requested that signed sponsorships also appear. Doctolib and
Naval Group were marked `Signé` and were absent from the shared registry.

## Decision

Display sponsors marked `Signé` or `Payé`, using the tier recorded in the tracker.
Keep one shared registry for the French and English home and sponsoring pages.
Use official logos and concise bilingual descriptions based on official sources
when a sponsor has not supplied a pitch.

## Evidence

Sources consulted on 2026-12-02:

- The [sponsor tracker](https://docs.google.com/spreadsheets/d/1SNPW56YzLBaMgcgxKNZkTebaB238GGztlKPqgyGQQ5U/edit?gid=803598830)
  listed Doctolib as Gold with status `Signé` on row 68, and Naval Group as
  Platinum with status `Signé` on row 153.
- [Doctolib's corporate site](https://about.doctolib.fr/) describes its digital
  tools and AI assistants for healthcare professionals and patients. The white
  wordmark comes from the logo archive linked by its
  [press kit](https://about.doctolib.fr/kit-presse/).
- [Naval Group's site](https://www.naval-group.com/fr) describes its ships,
  lifecycle services, digital systems and cybersecurity activities. The logo
  paths come from its [official SVG](https://www.naval-group.com/themes/custom/customer/logo.svg).
  The white variant follows page 8 of the
  [supplied brand guidelines](https://drive.google.com/file/d/1qHzcqZkRF4OFKA0qaA4p6OcYq6miYXoc/view)
  for use on dark backgrounds; the geometry and proportions are preserved.

## Alternative

Waiting for payment would keep signed sponsors off the site and would not meet
the organizer's publication request.

## Consequences

The roster can include sponsors before payment. Reconcile eligibility and tiers
with the current tracker when updating content; this record is dated evidence,
not a live status feed. Follow the [content guide](../development/content.md#sponsors)
for the current editing workflow.
