# Dr. Unslopovich's diagnosis: portfolio notebook

Stack: React + Vite, web. Reviewed: cover and all eight pages, from the running app.
Top tasks: see the projects, get in touch.

| | Task path | Truth | Native fit | States | Access | Specificity | Total |
|---|---|---|---|---|---|---|---|
| Before | 2 | 3 | 2 | 2 | 2 | 3 | 14/24 Admitted |
| After | 3 | 3 | 3 | 3 | 3 | 3 | 18/24 Outpatient |

Both scores were given by the same reviewer who built the page. Performance: not profiled.

## Critical, fixed
- Highlighter could only mark lines with a mouse. Lines now take Tab and Enter while it is on.

## Noticeable, fixed
- Contact was four page turns away. A page picker jumps to any section.
- Pages had no address and Back left the site. Each page has its own URL.
- Opening the cover dropped keyboard focus, so arrow keys did nothing.
- Stats did not say where the numbers came from.
- One internship line said more than the source did. Reworded.
- Coloured stripe beside each experience point. Now a normal list.

## Minor, fixed
- Small link targets, repeated "code" link names, sparkle icon, unused font, heading that did not match its page name, tablet label hidden by the open book.

## Waived
- clickable-div in Book.jsx: tapping the paper is a shortcut. The arrows, picker and keyboard do the same job.

## Still open
- Photo and testimonial are placeholders.
- On a phone the desk controls come before the notebook.

## Not checked
- Performance, a real phone, a real screen reader, and contrast of text over gradients (the probe could not measure it).
