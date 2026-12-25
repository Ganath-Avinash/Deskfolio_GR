# Deskfolio

My portfolio, built as a notebook on a desk. Drag the pages to turn them.

![The closed notebook on a desk, with a keyboard, coffee, lamp and plant around it](docs/cover.jpg)

![The notebook open on its last two pages, the contact letter and a signature](docs/open.jpg)

## What you can do

- Drag the cover or a page to turn it, or use the arrow keys. **Contents** jumps to any page.
- Turn on the lamp. The desk dims and falls out of focus.
- Click the keyboard, the music player, the coffee or the tablet.
- Hold any object to move, resize or remove it.
- Change the cover and mat colours, highlight text and add stickers.
- Write me a letter from the Contact page.

The Coding stats page loads my LeetCode numbers live. If your device asks for reduced motion, the animations are switched off.

## Built with

React, Vite, plain CSS and Lenis. The contact form is one serverless function that sends email through Resend.

## Run it

You need Node.js 20.19 or later in version 20, or 22.12 and up.

```sh
npm install
npm run dev
```

Everything works without any setup except the contact form.

## Contact form

1. Verify your domain in [Resend](https://resend.com).
2. Copy `.env.example` to `.env.local` and fill it in. Git ignores that file.
3. Restart `npm run dev`.

| Setting | What it is |
| --- | --- |
| `RESEND_API_KEY` | Your Resend key. Never commit it. |
| `CONTACT_FROM` | The sender, on your verified domain |
| `CONTACT_TO` | The inbox that receives the letters |

The form accepts 3 letters an hour from one visitor and 40 a day in total.

## Deploy

The project is set up for Vercel. Import the repository, add the three settings above under Environment Variables and deploy. `vercel.json` adds the security headers.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content.js` | All the words, numbers and links |
| `src/theme.js` | Desk objects and colours |
| `src/Pages.jsx` | The twelve notebook pages |
| `src/Book.jsx` | Page turning |
| `api/contact.js` | The contact form's server side |

[HOW_IT_WORKS.md](HOW_IT_WORKS.md) explains the rest.

## Credits

Inspired by [Deskfolio by Feral UI](https://feralui.dev/deskfolio). Logos belong to their owners.
