# Netra (healthy eye)
An vision based focus and exercise app for eye health.

Created by Sayi Krishna P K. Copyright (c) 2026, all rights reserved (see LICENSE).

## Run locally
    npm install
    npm run build
    npx serve public

## transition
`ZOOM_CYCLE_MS` in `src/Game.ts`, marked `// transition`, is the time for one zoom in and out
(48000 = 48 seconds). A new sentence appears after each cycle. Rebuild after editing.

## Deploy
Build, then upload the contents of `public/` to the S3 bucket and invalidate the CloudFront cache.
