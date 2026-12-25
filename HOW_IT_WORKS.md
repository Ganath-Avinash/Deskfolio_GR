# How this site works

- `src/content.js` holds every word, number and link. Edit this first.
- `src/theme.js` lists the desk objects, background colours, cover colours, inks and stickers. Add or remove a line to change a palette.
- `src/Pages.jsx` turns the content into the twelve notebook pages. Keep the total even, because every sheet has two sides.
- `src/Book.jsx` turns the pages. While you drag, the distance moved becomes an angle for the sheet. Let go past about a third and it finishes, otherwise it falls back. The highlighter is here too.
- `src/Desk.jsx` puts the desk, book, stickers and the two toolbars together.
- `src/Draggable.jsx` makes objects and stickers movable. Hold one to get Resize and Delete. "Put everything back" is in the Background panel.
- `src/ContactForm.jsx` is the handwritten form. It sends to `api/contact.js`, which passes the message to Resend.
- `src/useLeetCode.js` fetches your LeetCode count and contest rating when the page loads. If that fails, it shows the last saved numbers from `src/content.js` with their date. HackerRank and GeeksforGeeks are typed in by hand there.
- `src/Charts.jsx` draws the rating graph and the ring of solved problems.
- `src/Signature.jsx` draws the signature on the last page. Change the points in `STROKES` to use your own.
- `api/_limit.js` limits the contact form: 3 letters an hour from one visitor, 40 a day in total.
- `vercel.json` holds the security headers. If you add a script, font or service from another site, allow it there.
- `src/sound.js` plays `keyeffect.mp3` for the keyboard and `music.mp3` for the player. Only the first sound waits, for Chrome.
- `src/assets/stickers` has the logos, already cut out with a white edge. Add a `.webp` there and use its file name in `src/content.js`. The two on the cover are `worn-esp32` and `worn-knight`, placed in `src/Book.jsx`. The GA mark is there too, drawn with CSS.
- `src/assets/soft` has blurred copies of the desk and objects. They fade in when the book is open or the light is on, which is lighter than blurring live.
- `src/assets/shadows` has two shadows for each object: a tight one where it touches the desk and a soft one behind it. `tall` in `src/theme.js` sets how long the shadow is.
- The objects on the clear desk are listed in `src/theme.js` under `objects`. Change `left`, `top`, `width` or `turn` to move, resize or rotate one.

The background colours do not tint the whole photo. The desk has a second picture that is only the mat, in grey, with the objects cut out. The site colours that and lays it over the photo.

## Connect the contact form
1. In Resend, verify `ganathavinash.site`.
2. Open `.env.local` and put your key after `RESEND_API_KEY=`. Git ignores this file.
3. Restart `npm run dev`.
4. Add the same setting where you host the site. `api/contact.js` is written for Vercel.

Until then the form says it is not connected and keeps what the visitor typed.

## Run it
`npm run dev` to work on it, `npm run build` to make the version you publish.
