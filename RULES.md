# Rules for every update

One update = one short note that a shop owner understands in 20 seconds.
`node scripts/release.mjs check` enforces the rules marked ✔. GitHub runs it on every push.

## When to write a note

Write one when an update is **live** and a user can **notice** it: something new, something better, or a fix for something they met.

Do not write one for internal work: refactors, tests, security patches, admin pages, settings that are off, or anything not switched on for users yet.

Several small updates on one day share one note.

## Version number ✔

| Change | Number | Example |
|---|---|---|
| New name or a new product era | first | 2.7.1 → 3.0.0 |
| Users can do something they could not do before | middle | 2.7.1 → 2.8.0 |
| Only fixes and small improvements | last | 2.7.1 → 2.7.2 |

Numbers never skip, never go back and are never reused. A published note is not rewritten; a mistake in it is corrected and said in the next note.

## Writing

1. ✔ Title: at most 60 characters. Say what the shop can do now.
2. ✔ 1 to 5 lines. Each line is one sentence of at most 110 characters.
3. ✔ Each line starts with one tag: `[Mới]` new, `[Tốt hơn]` better, `[Sửa lỗi]` fixed. English: `[New]`, `[Better]`, `[Fixed]`.
4. ✔ Vietnamese and English have the same lines in the same order.
5. ✔ Call the reader "shop", never "bạn".
6. Most useful line first. Name the button or page exactly as it is on screen.
7. Give a number when there is one: "1,2 giây, trước đây 46 giây". Only numbers somebody measured.
8. Use the words a shop types into a search box, first of all in the title: packshot, thử đồ, người mẫu AI, đổi nền, ảnh sản phẩm.
9. A fix says what was wrong. "Giảm" (fewer) is honest when a problem can still happen.

| Write | Not |
|---|---|
| Upscale 2× hoặc 4× ngay dưới ảnh kết quả. | Cải thiện hiệu năng và trải nghiệm. |
| Packshot chọn được mặt sau. | Ra mắt tính năng packshot đột phá. |

## Never publish

- ✔ Names of AI suppliers or models, and internal words (commit, deploy, API, logic v61).
- ✔ Promises: "coming soon", dates, plans.
- ✔ E-mail addresses and internal addresses. Only the sites listed in `scripts/release.mjs` may be named, in notes and in the README.
- Names, photos or numbers of customers and staff.
- Prices, credits paid to suppliers, prompts, quality scores and thresholds.
- Security problems, even fixed ones, in a way that shows how to use them.
- A product or feature that emageai.studio does not mention yet. Ask the owner first.

## Pictures

- ✔ `ui: yes` (the screen looks different) needs a picture: `images/<version>-<name>`, at most 400 KB.
- ✔ Every picture has a description: `alt_vi` and `alt_en` in a note, `alt` in the README. Say what is in the picture, not "screenshot".
- Take it from the live product, not a mockup.
- Show the whole picture. Never use one where the model's head is cut off.
- Only garments Emage may show, and only its AI model Sienna. No real person's face, no customer data, no account name or e-mail on screen.
- Replace the pictures in the README when the screens in them change.

## Steps

1. `node scripts/release.mjs new 2.8.0`
2. Fill in `releases/2.8.0.md`. `source` is the short id of the version that is live.
3. If a limit changed, edit the spec table in `README.md` **and** `README.en.md`, and the version line under it.
4. `node scripts/release.mjs build`
5. `node scripts/release.mjs check`
6. Commit as `2.8.0: <title_en>` on a branch and open a pull request. GitHub runs the check.
7. Merge it once the owner is happy with the words. GitHub then makes the release by itself.

The GitHub Release title is made for you: "Emage AI 2.8.0 · <title_vi>". The name comes first because people search for it.
emageai.studio reads `releases.json`, so a merged note also reaches the website.

Do not edit `CHANGELOG.md`, `CHANGELOG.en.md`, `releases.json` or the part of the READMEs between the `release:notes` marks by hand. Step 4 writes them.

## Before merging

- [ ] It is live, and I tried it or saw it on the live product.
- [ ] A shop owner who never met the team understands every line.
- [ ] Nothing from "Never publish" is in the text or the picture.
- [ ] The spec table still tells the truth.
