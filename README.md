# Industry 4.0 | TVS Training & Services

© TVSTS 2026 · Designed by Max Savio

## Publish the standalone practice site

1. Extract the ZIP. In GitHub create a repository such as Industry-4-0. Use a new repository or remove any previous private server files before publishing. Never publish the Version 2 database, server files, real credentials or student records.
2. Choose **Add file → Upload files** and select the files inside the extracted folder. Keep index.html, style.css, app.js, profiles.js, config.js, course.js, lectures.js, logo.png, factory.jpg, the two font files and supporting files together at the top level. Commit to main. The optional .nojekyll marker can be omitted if hidden by Windows.
3. Choose **Settings → Pages → Build and deployment → Deploy from a branch**. Select **main** and **/(root)**. Save. Open the HTTPS address shown by GitHub after the deployment completes.
4. Choose Preview course to inspect the syllabus. Choose Enrol now for a local test profile. The administrator uses the previously supplied demo credentials in the same sign-in form. No server installation, package manager, build or API key is required.
5. To test the forum, create two different demo profiles in the same browser on the same site. Sign out between profiles. Post a question as the first learner and reply as the second. Use the admin dashboard to review scores, filter learners inactive for more than 120 hours, moderate posts and open Trial run or Answer key.

[GitHub publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Data and privacy

This package runs entirely in the browser. Profiles, progress, inactivity, scores, password verifiers and posts use localStorage. The browser stores consented test recordings in IndexedDB. The application does not send them to GitHub or an instructor. They can be removed through Results & recordings or by clearing site data. Clearing site data also deletes profiles and progress. Other people with browser access may access local data. Use fictional IDs, practice passwords and consenting adult testers on a private device. Do not use real credentials or assess actual learners on this public demonstration.

Local role checks are for practice. Browser files, including the question bank and correct options, can be inspected. Do not upload confidential material or reuse these questions in a secure exam after publishing them. The administrator sees profiles created in the same browser only. There is no central database, remote proctoring, migration from previous packages or cross-device sync.

## Shared delivery

For a real cohort, host the full Version 2 application on a separate HTTPS server with persistent storage. Set a new unique administrator password there. To use GitHub Pages as a public entrance, set SHARED_PORTAL in config.js to the full HTTPS URL of that site. Sign-in and enrolment will open there. This is a link, not a data transfer.

For a public entrance without exposing practice answers, BEFORE your first commit replace course.js with the metadata-only public/course.js from Version 2 and replace profiles.js with an empty file. Set SHARED_PORTAL as described above. Leave the private Version 2 files off GitHub Pages. The local practice mode needs the original course.js and profiles.js from this ZIP.

## Course and playback

The 40-hour plan covers 22 hours of scheduled YouTube excerpts across 11 modules, 12 hours of practical activities and six estimated hours of assessment and review. Each module has a diagnostic pretest and two gated topics. Each checkpoint requires 4/5. All modules unlock the 25-question final. Admin trials bypass the gates without changing learner records.

Use HTTPS and allow camera and microphone access for learner tests. Video playback requires an internet connection and YouTube embedding permission. Check the [playlist](https://www.youtube.com/playlist?list=PLZ2ps__7DhBYMPKbh4tomTEoMiXTq9_3e) on the published site. lecture-map.csv lists timings. Edit lectures.js to change actual playback. The participant interface supports fullscreen and rewind within the excerpt. It provides no forward or download button. Public YouTube content and operating-system screen recording cannot be fully controlled by a webpage.

[Company logo](https://www.tvsts.com/wp-content/uploads/2025/03/tvsts-logo.png) · [Factory photograph](https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=85) · Inter license in OFL.txt.
