# Exit Course Requirement — HTR

A privacy-conscious, static course guidance website for R23/HTR exit-course planning.

## Public website

GitHub Pages URL (after Pages is enabled and deployment succeeds):

https://kl2300030695.github.io/exit-course-requirment/

## What it does

- Explains how to distinguish passed, already registered/awaiting-result, and potentially outstanding courses.
- Shows a general, non-student-specific HTR course reference.
- Allows an authorized coordinator to open the existing private HTML dashboard **on their own device** without uploading that file to a server.

## Privacy and accuracy

**Do not commit the original HTR HTML dashboard to this public repository.** It embeds student names, registration numbers, grades, backlog and course-status details for 196 students. A client-side student-ID lookup would not protect that data if hosted publicly.

The website does not fetch university ERP data. Its general course list is historical planning guidance only, not an eligibility or registration decision.

## Publish using GitHub Pages

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The included `Deploy static site to GitHub Pages` workflow deploys the `index.html` file after a push to `main`.
4. After the workflow succeeds, share the GitHub Pages URL above.

For an actual public student-ID status lookup, use an authenticated backend that limits each student to their own authorized record; never ship the full dataset to the browser.
