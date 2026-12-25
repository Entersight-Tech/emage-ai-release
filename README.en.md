<p align="center">
  <img src="images/banner.jpg" alt="AI model Sienna wearing the same outfit in five photos made with Emage AI" width="100%">
</p>

# Emage AI: what's new

**Emage AI is an AI fashion photo studio for Vietnamese fashion sellers, made by Entersight (formerly MUSE Studio).** It turns product photos into on-model photos of the same garment, then changes poses, backgrounds and makeup, and exports clean packshots.

[Website](https://emageai.studio/?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Request access](https://emageai.studio/contact?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Blog](https://emageai.studio/blog?utm_source=github&utm_medium=referral&utm_campaign=release-repo) · [Changelog](CHANGELOG.en.md) · [Tiếng Việt](README.md)

## Latest update

<!-- release:notes -->
### 2.7.1 · 25/12/2026 · AI label inside the file, fewer stray letters

- **New:** Studio and upscaled photos now carry an AI source label inside the file.
- **Fixed:** AI adds fewer letters, numbers or logos that the garment does not have.
- **Fixed:** Đổi Pose picks up a person from the background photo less often.
- **Fixed:** Packshot follows the item named in the note.
- **Better:** The home page now shows Emage's AI model, Sienna.

**Earlier updates**

- **2.7.0** (23/12/2026): Match colours to a sample photo
- **2.6.0** (16/12/2026): More accurate body shapes
- **2.5.0** (13/12/2026): Your own AI model, and an app on your phone
- **2.4.0** (06/12/2026): New home page, faster photos
- **2.3.0** (01/12/2026): Trend templates and email sign-in

[See the full history](CHANGELOG.en.md)
<!-- /release:notes -->

To hear about new versions, press **Watch → Custom → Releases** at the top of this page.

## What it does

The app is in Vietnamese. The names below are the ones on screen.

| Job | Result |
|---|---|
| **Lên Model** (on-model) | A product photo becomes a photo of a model wearing it |
| **Try-On** | Put a garment on the model in an existing photo |
| **Đổi Pose** (change pose) | A new pose with the same person and clothes |
| **Makeup & Tóc** (makeup and hair) | Makeup and hair taken from a sample photo |
| **Đổi Model** (change model) | Same outfit, different person |
| **Sửa ảnh** (edit) | Change one detail by describing it |
| **Packshot** | Plain-background product photo: front, back or angled |
| **Canvas** | Link several steps into a chain and run it once |
| **Tạo nhân vật AI** (AI model) | The shop's own AI model, reused in every shoot |

The same AI model in the same outfit, four runs:

| Lên Model | Đổi Pose | Makeup & Tóc | New scene |
|---|---|---|---|
| ![Sienna, an AI model, in a black halter top and fringed skirt on white](images/example-on-model.webp) | ![Sienna from behind, holding up her hair, same outfit](images/example-pose.webp) | ![Sienna with a curled bob, same outfit](images/example-makeup-hair.webp) | ![Sienna between stone columns, same outfit](images/example-scene.webp) |

## Specs

| | |
|---|---|
| Product photos per Lên Model run | 1–5, plus up to 4 accessories |
| Photos made per run | 1, 2, 4 or 8 |
| Aspect ratios | Automatic, 3:4, 4:5, 1:1, 9:16 |
| Upscale | 2× or 4×; a 4× photo is about 6,000 px on its long side |
| Time | Lên Model about 2–3 minutes a photo, Try-On about 1–2 minutes |
| Input files | JPG, PNG, WebP, up to 20 MB each |
| Colour | 19 presets, or match 1–3 sample photos |
| Lighting | 5 ready setups, or place the lights yourself in Canvas |
| AI model | 10 photos each: 6 of the face, 4 full body |
| Canvas | Up to 8 creation steps per run |
| Works on | Desktop and phone browsers; installs on the home screen |
| AI label | Downloaded photos carry an AI source label in the file |

Specs of version 2.7.1, 25/12/2026.

## Interface

| Pick the job | Pick the model |
|---|---|
| ![Job list in the Photo Studio](images/studio-choose-task.webp) | ![Model and angle picker](images/studio-choose-model.webp) |
| Seven photo jobs in one list on the left. | AI picks the best angle, or the shop chooses. |

### How the interface changed

| 06/2026: the KYE library | 12/2026: the Emage AI home page |
|---|---|
| ![KYE library search page, June 2026](images/history-2026-06-kye-library.jpg) | ![Emage AI home page, December 2026](images/2.7.1-home-desktop.jpg) |

| When | What changed |
|---|---|
| 04/2026 | Black background to white, easier text |
| 10/2026 | Works on phones; every page shares one look |
| 11/2026 | Photo Studio in three parts: job, viewer, past runs |
| 12/2026 | New home page with before and after photos; installs on a phone |

## From KYE to Emage AI

| Era | When | Main steps |
|---|---|---|
| **KYE** (0.x) | 11/2025 – 08/2026 | Self-tagging library, try-on, model library, moodboards |
| **MUSE Studio** (1.x) | 09/2026 – 11/2026 | Chat-style studio, step-by-step on-model photos, Canvas |
| **Emage AI** (2.x) | since 16/11/2026 | New name, lighting, packshot angles, own AI models, colour match |

## Good to know

- AI can still get text, logos, fabric or small details wrong. Check each photo before posting it.
- There is no self sign-up yet. Leave your details on the [contact page](https://emageai.studio/contact?utm_source=github&utm_medium=referral&utm_campaign=release-repo) to get an account.
- Emage AI is not related to the companies called "Emage" in Singapore.

## About this repo

This repo holds release information only, not source code. Each version has a short note in [`releases/`](releases), written by [RULES.md](RULES.md).

Follow Emage AI: [LinkedIn](https://www.linkedin.com/company/emageai-studio) · [Instagram](https://www.instagram.com/emageai.studio) · [Threads](https://www.threads.com/@emageai.studio)

© 2026 Entersight. Pictures and text in this repo belong to Entersight.
