# Bryan's iPhone Apps

Home-screen web apps (PWA) for Bryan's iPhone. No App Store, no Mac.

**Live:** https://bryanb2222.github.io/iphone-apps/

## Install on iPhone
1. Open the live link in **Safari**.
2. Tap **Share**.
3. Tap **Add to Home Screen** → **Add**.

## Apps
- 📝 **Notes**: quick notes, saved on the phone.
- 🔨 **Job Checklist**: tasks per job, check them off.
- 📐 **Feet-Inch Calc**: add and subtract feet, inches and sixteenths.

## Add a new app
1. Copy `apps/notes/` to `apps/<name>/` and edit it.
2. Add a tile for it in `index.html`.
3. Add its path to `FILES` in `sw.js` and bump `CACHE` (e.g. `bryan-apps-v2`).

All links are relative, so the site works under the `/iphone-apps/` subpath.

## Copyright

Copyright © 2026 Bryan Bucholz. All rights reserved. All intellectual property in this repository belongs strictly to Bryan Bucholz; no license is granted to copy, modify, or redistribute.
