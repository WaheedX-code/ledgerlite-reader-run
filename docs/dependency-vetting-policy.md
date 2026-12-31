# LedgerLite dependency vetting policy

A dependency is any package the app installs and runs, and each one is code trusted with users' data. Check a package against this policy before adding it. This policy covers the package half of vendor risk; the Vercel vendor-risk ticket, TICKET-15, stays owner-held and deferred.

## Check the licence first

Automatically approved, no sign-off needed: MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, Unlicense and CC0-1.0.

Flagged for review, sign-off needed before merge: GPL-2.0, GPL-3.0, AGPL-3.0, LGPL in any version, SSPL, and anything not on the approved list, including custom licences. These are copyleft licences: depending on how the package is used, they can oblige LedgerLite to release its own source, and for AGPL, merely offering it as a network service can trigger that. LedgerLite is a commercial product, so an AGPL dependency pulled in unnoticed is a legal exposure, not a style issue. The engineer adding a package should not make that call alone.

Never approved, no exceptions: any licence marked no commercial use or personal use only, source-available licences with no compatible conversion date, and any package with no declared licence at all, which in law means full copyright reserved by the author.

Apache-2.0 is approved deliberately: @prisma/client and typescript are both Apache-2.0, checked against their own LICENSE files, and a policy that flagged the existing stack on first use would be ignored within a week. Unlicense and CC0-1.0 are named explicitly so either dedication is covered by policy when the SBOM review checks the tree for one. A public-domain dedication waives copyright entirely, so there is no legal problem, only a gap in the text if the list does not name it.

No special tool is needed for the check. For the package being considered, run npm view <package> license version; curl -s https://api.npmjs.org/downloads/point/last-week/<package>; echo, replacing both occurrences of <package> with its name. Read the published licence, latest version and weekly download count before deciding. This checks the package on npm, not a copy already installed.

## Then check it is alive and safe

A new package must meet all three bars at the moment it is added.

Bar A, adoption: at least 100,000 weekly downloads on npm, or it is a direct, named dependency of a package already trusted.

Bar B, maintenance: a commit or a release within the last 12 months on its source repository.

Bar C, known vulnerabilities: no unresolved critical or high-severity advisory in the GitHub Advisory Database or in npm audit output at the time it is added. The audit job watches packages already in the tree; this check is for a new package, before it gets in.

## Who signs off

A new production dependency, anything under dependencies in package.json, needs a review on that pull request confirming the licence and the three bars were checked. Working solo, that review is your own after a delay: wait at least a day, then review the diff fresh with the pull request checklist you will save as docs/pr-review-checklist.md in Step 7, before merging. With a reviewer, the reviewer reviews the pull request and gives explicit approval before merge. A devDependency, which never ships in the running app, needs no such review.

This is checkable, not a judgement call: a pull request that adds a line to dependencies without that review on it is a process violation.

## The baseline

All but one of the sixteen packages in package.json at the start of this project pass this policy; zod is the known exception until Step 12. The baseline includes Next.js 16.5.1, React 19.3.1, @clerk/nextjs ^7.13.0, @types/react 19.3.4, @types/react-dom 19.3.0, eslint ^9.39.5 and eslint-config-next ^16.5.1. The overrides entries for the two @types packages lock those same devDependencies to the same versions; they are not extra packages in the sixteen. All of those versions came from Project 1 setup. The two vitest rows are checked against this same policy before they are installed as devDependencies in Step 9; they are not part of the starting baseline.

| Package | Licence | Passes? | Notes |
| --- | --- | --- | --- |
| @clerk/nextjs | MIT | Yes | ^7.13.0, upgraded in Project 1 setup for Clerk Core 3; actively maintained, high download volume |
| @prisma/client | Apache-2.0 | Yes | Industry-standard ORM |
| next | MIT | Yes | See Entry 1 in docs/pipeline-tuning-log.md for its advisories |
| react / react-dom | MIT | Yes | 19.3.1, upgraded with Next.js in Project 1 setup |
| zod | MIT | No, exception | About 438M weekly downloads; installed ^3.23.8 (locked 3.25.76) has one high advisory, so not a clean Bar C pass; Step 5 records the exception and Step 12 upgrades |
| typescript (dev) | Apache-2.0 | Yes | None |
| tailwindcss (dev) | MIT | Yes | None |
| postcss / autoprefixer / eslint / eslint-config-next (dev) | MIT | Yes | None |
| vitest (dev, added in Step 9) | MIT | Yes | ^4.1.11 range; 4.1.12 installed |
| vitest-mock-extended (dev, added in Step 9) | MIT | Yes | v5.1.1 |
| @types/node (dev) | MIT | Yes | Type definitions for Node.js |
| @types/react (dev) | MIT | Yes | 19.3.4, exact pin matching the overrides entry; type definitions for React |
| @types/react-dom (dev) | MIT | Yes | 19.3.0, exact pin matching the overrides entry; type definitions for React DOM |
| prisma (dev) | Apache-2.0 | Yes | Command-line tool for @prisma/client |

For a new package, check its licence and weekly downloads with the command above, then check recent maintenance and open high or critical advisories before adding it. The pull request checklist asks the reviewer to confirm that check on every pull request that adds a dependency.

