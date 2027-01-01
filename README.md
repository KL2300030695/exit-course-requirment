# Y23 HTR exit requirements

[Student portal](https://exit-course-requirment.vercel.app/) · [Public course guide](https://exit-course-requirment.vercel.app/progress.html?guide)

Students sign in through KL Microsoft Entra and review their own CGPA, registered and earned credits, pending results, and course history. The progress API derives identity from a signed session. The ERP link opens the official site separately. This is a workbook snapshot for planning. Faculty determine equivalences and degree eligibility.

## Astro and React student application

The sign-in screen, sample dashboard, student progress and public guide use React JSX and Tailwind CSS. Edit components in src/. Astro renders the landing page at build time and bundles the interactive React dashboard in dist/. The original campus illustrations are served from public/art/. The existing /progress.html URLs remain valid. No student records are used in the front-end build.

Run npm ci, npm test and npm run build with Node 22 or newer. For a local sample run npm run preview -- --port 8193 and visit http://localhost:8193/progress.html?demo. The static preview has no server authentication. The production server provides the signed-in API.

## Rules

The guide merges 23 TABLE rows with the separate PE-3 entry from Courses. SDC, PRI, PE-3 and certification evidence require review. Check the alternate Chemistry, Physics and ME codes with faculty. Only promotion P contributes to completed requirements. Course history retains other outcomes. Zero displayed credit totals on pending rows indicate no credit posted in the export.

## Data refresh

Use Node 22 or newer and Python with openpyxl in a private workspace. Run from the repository root with the workbooks stored outside it.

```sh
umask 077
set -o pipefail
python scripts/import.py /private/results.xlsx /private/requirements.xlsx | node scripts/pack.cjs > ../cohort.private
npm test
HTR_Y23_PROGRESS_V1="$(cat ../cohort.private)" npm run build
```

The importer checks all four branch sheets against Course Detail. Review the public rules JSON and audit logic together if categories change. The private output is compressed, not encrypted. Set HTR_Y23_PROGRESS_V1 as a sensitive production variable in the approved Vercel project before deployment. Never commit the private output, student spreadsheets, faculty list or credentials.

## Deployment

GitHub Pages serves the historical root index with links to Vercel. The production project is deployed separately. It uses dist/ and api/ with the existing AUTH_MICROSOFT_ENTRA_ID_ID, AUTH_MICROSOFT_ENTRA_ID_ISSUER and AUTH_MICROSOFT_ENTRA_ID_SECRET settings. The callback is tied to the production origin.

The private faculty and shortlist implementation stays in Vercel. For a production release, overlay this repository's new application files on the pinned private files using scripts/release.mjs. This preserves api/_admins.js, api/session.js, public/dashboard.html, public/dashboard.js and public/style.css by their existing Vercel file references. The public checkout has minimal session and administrator adapters for testing. Do not replace the private deployment with a direct Git import.

Run npm test first. Set VERCEL_TOKEN, VERCEL_TEAM_ID, and VERCEL_PROJECT_ID in the release environment. Run node scripts/release.mjs and check the deployment reaches READY. No student data belongs in the deployment source files.
