# Kenneth 学习乐园 — notes for maintainers

Offline web app (PWA) for a first-grader, served by GitHub Pages from `main` at
https://yfc0169-tech.github.io/Kenneth/ (path is case-sensitive). The parent installs it on iPad via Safari → 添加到主屏幕.

## Rules from the parent
- Chinese: **no pinyin anywhere** (he hasn't learned it). `.py, rt, .bigpy` are hidden by CSS; don't add pinyin questions.
- English and math stay at the simplest preschool level.
- Every lesson needs a short story using its words; monster battles stay.

## Adding content
All content is in `data/lessons.js` (`window.LESSONS = {zh:[books], en:[books], ma:[books], extra:...}`).
A book is `{id, name, lessons:[...]}`. Lesson ids must be unique across all books.

- English lesson: `{id, name, items:[{en, zh, pic(emoji)}], sentences:[...], stories:[{t, lines:[{en, zh}]}], mon?}`
- Math lesson: `{id, name, kind, mon, ...}` where kind is one of
  `count` (lo, hi), `numzh`, `compare`, `next`, `add` (max), `sub` (max), `shape`.
  Questions are generated in `mathItems()` in `index.html`; a new kind needs code there.
- Chinese lesson: see existing `zh` books (chars with words, text, stories).

## After any change
1. Change the cache name `C` in `sw.js` (e.g. `kenneth-<new hash>`) so installed iPads pick up the update.
2. Test locally (`python3 -m http.server`, open in a Playwright iPad device; `#autotest` marks correct answers).
3. Commit and push to `main`; Pages redeploys in ~1 minute. iPads update next time the app opens online.

## Star shop
The 🎁 商店 (sticker capsules, mascot hats, parent-confirmed reward coupons) lives in `tools/shop.js` and is inlined into `index.html` in a `<script>` block (search `window.SHOP=`). Its state is in localStorage key `kenneth.shop`; stars stay in `kenneth.v1`. The parent gate is a 2-digit × 2-digit multiplication.
