# My Mishna – read this before any work on the site

More than one chat works on this site. **Before every build or push: pull GitHub `main`, and keep what is there.**
After every build: `python3 src/wire.py` (puts `js/early.js` in every page and refreshes the version marks; without it the pages jump).
When mishna or daf texts change: `src/mkask-read.js`, then `src/mkask.py` (so Reb Mishna knows the new text).

## The PDF of the daf (`daf/print.js`, `daf/print.html`) – the owner's rules, Dec 27 2026
Do not change the layout unless he asks. Raise `print.js?v=` in `print.html` with every change.

**The Gemara with biur and Rashi**
1. One pattern on every page. Never several layouts on one sheet to squeeze things in.
2. Two equal columns, read straight down: first the right one, then the left (in English the left one first).
3. Every number is one piece: the words of the Gemara on one line, the biur on the line under it, and **its own Rashi right under it** in a light box. Never the Rashi in another column or on another page, away from its number.
4. No Rashi on a piece: the Gemara simply goes on. No empty side.
5. What runs into the next column or page is marked with its number: "10 המשך", "רש״י 10 המשך".
6. Easy on the eyes: large enough letters, air between the lines. Not jammed to save paper, and not dozens of pages either.

**The summaries (Daf Bites)**
7. The same two equal columns on every page, and they start on a new page after the Gemara. Only a wide table or picture takes the full width.
8. A box is never taller than its words: no empty space inside a box (Dec 27, evening); what is left over goes between the boxes. No large blanks. Nothing is cut off, and nothing runs into the page number.
9. The questions stand next to each other in one row, at the end.

**Every page**
10. Between the columns: space, and a gold squiggle.
11. Amud beis starts with a full gold line across the page.
12. In the corner: daf, amud and page of that amud: "דף ד׳ עמוד א׳-1". Two on one page: "דף ד׳ עמוד א׳-6, עמוד ב׳-1".
13. At the bottom: page number, "נערך על ידי משנה שלי", and a link to that daf.

**The cover** (a whole masechta)
14. On top: מסכת and its name, large, with the dapim. In the middle: "דער דף קלאר געמאכט" on a gold band, and four cards: סיכומים (קורץ און לאנג), ביאור משולב, טשארטס, צורת הדף. At the bottom: the logo, משנה שלי, and the Mymishna.com link. Not "פאר גרויס און קליין".

**What one can choose, and sharing**
15. Daf Bites only / with Gemara, biur and Rashi / with the Vilna page / only the Gemara / only the Vilna page. "Vilna" is the HebrewBooks version. Also reachable from the settings on every daf page.
16. The message that goes with the PDF has a link to that very daf. WhatsApp leaves the words out when a file comes along, so there is also a button that sends the link by itself.
17. A daf that does not load never blanks the rest: it is tried again, and the reason is shown.
18. Yiddish, Hebrew and English get the same.

## The site itself
- No jumping: a page is shown once, when it stands (`js/early.js`).
- Every limud opens where it was left, also when going back and forth (`js/menu.js`).
- All settings work from every page, also "learn without internet", and closing one returns to the same place.
- The bottom bar: היינט, משניות, לימודים, פרעג רבי משנה, איינשטעלונגען.
- A choice of fonts in the settings of every page (`js/menu.js`, files `js/font-*.js`): one for the words of the Mishna and Gemara, one for the biur and everything else. Pictures keep their own letters.
- A 💬 button on every page (`js/menu.js`, `js/fb.js`).
- The pictures of a mishna stand right under it, never after the next mishna has started (also in print).
- Two leshonos with two shitos: one chart of four boxes, the shitos across and the leshonos down.
- Reb Mishna (`js/ask.js`) works on the device only, with no outside service and no tokens.
- `js/html2canvas.min.js` is always loaded with `?v=1` (phones kept an old "not found" for the address without it).
