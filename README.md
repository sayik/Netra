# Netra (healthy eye)
A free eye focus and tracking exercise for screen breaks.

## Run
    npm install
    npm run build
    npx serve public

## transition
`ZOOM_CYCLE_MS` in `src/Game.ts`, marked `// transition`, is the time for one smooth zoom from smallest to largest and back
(48000 = 48 seconds). A new sentence appears after each cycle. After editing, run `npm run build` and reload.

## Before deploying
Replace `https://example.com` in index.html, robots.txt, sitemap.xml and llms.txt with your domain.

## Credits
Based on BlinkCamp by ErezShahaf (MIT License, see LICENSE).
