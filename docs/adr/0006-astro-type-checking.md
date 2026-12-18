# ADR 0006: Type-checking Astro components

- Status: Accepted
- Date: 2026-12-18

## Context

The application checks TypeScript in Astro frontmatter, templates and browser
scripts. [Astro's checker](https://registry.npmjs.org/@astrojs/check/0.9.12)
requires TypeScript 5 or 6. Upgrading from TypeScript 6.0.3 to 7.1.2 rules out
that checker. Running `tsc` alone would omit the Astro components.

## Decision

Use `astro sync` to generate project types, then run `tsc` with
[Astro's content mapper](https://github.com/withastro/astro/tree/main/packages/language-tools/ts-content-mapper).
Use the same check locally and in CI. Keep the existing text report and fail CI
on type errors.

## Consequences

[TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#content-mappers)
requires explicit permission to run mapper code from installed packages. Keep
that permission in the type-check command. Astro still describes the integration
as [experimental](https://github.com/withastro/astro/pull/18053). The CLI reports
compiler diagnostics. Some language server hints are available only in the editor.
The fallback would require restoring the previous checker and TypeScript together.

## Evidence on 2026-12-18

Both tools detected deliberate errors in frontmatter, a template expression and
a browser script and returned a failing CI status. The new check included all
109 project components. The mapper release fixed [incorrect diagnostics for imports named Props](https://github.com/withastro/astro/pull/18973).

Both packages are MIT-licensed and maintained in [Astro](https://github.com/withastro/astro)
(64,676 stars). npm downloads cover December 10-16. Release counts cover the 90
and 365 days ending December 17, excluding the mapper's initial placeholder.

| Package                                                                               | Stable release       | Weekly downloads                                                                                    | Releases (90 / 365 days) |
| ------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ |
| [@astrojs/check](https://registry.npmjs.org/@astrojs%2fcheck)                         | 0.9.12 on October 21 | [7,189,950](https://api.npmjs.org/downloads/point/2026-12-10:2026-12-16/@astrojs%2fcheck)           | 2 / 6                    |
| [@astrojs/ts-content-mapper](https://registry.npmjs.org/@astrojs%2fts-content-mapper) | 0.2.1 on December 10 | [190,671](https://api.npmjs.org/downloads/point/2026-12-10:2026-12-16/@astrojs%2fts-content-mapper) | 2 / 2                    |

Across the monorepo, the same 90 days saw 555 main branch commits by 87 accounts
including bots, 507 merged pull requests, 291 issues opened and 278 closed.
Ten accounts merged changes, with the busiest handling 176 merges (35%).
Both packages list the same two npm maintainers and publish via GitHub Actions.
Merge counts do not establish who can publish a release.
