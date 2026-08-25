# NAITIK'S BIRTHDAY WEBSITE
## Final Design, UX, Architecture & Development Specification

**Birthday:** 25 August 2026  
**Project type:** Private personal birthday experience  
**Recipient:** Naitik  
**Relationship:** Best friend / brother  
**Primary feeling:** Four years of friendship preserved as a digital time capsule.

---

# 01. THE CORE IDEA

This website should **not feel like a normal website**.

It should feel like opening an old folder on a computer at 2 AM and discovering four years of someone's life inside it.

The experience should move through:

**ENTRY → STORY → MEMORIES → MUSIC → FUTURE → CONTINUATION → BIRTHDAY**

The website should feel:

- cinematic
- dark
- personal
- mature
- slightly imperfect
- nostalgic
- funny
- warm
- emotionally restrained
- premium without looking corporate

The most important rule:

> **Do not design the website to look emotional. Design it to feel real.**

The photos, small details, pauses and familiar things should create the emotion.

No generic friendship templates.

No hearts.

No romantic aesthetics.

No excessive gradients.

No giant paragraphs.

No "BEST FRIENDS FOREVER" typography.

No cheesy motivational quotes.

The tone is:

> **Two idiots who accidentally became brothers.**

The original brief explicitly establishes this brotherhood-first direction and says the site should show rather than lecture through real photos and short lines. 

---

# 02. ACTUAL PROJECT ASSET STRUCTURE

The current working folder should be treated as the source-of-truth content structure.

```text
letter/
│
├── Charlie Puth - See You Again.mp3
│
├── letter.txt
│
├── memories/
│   ├── ...
│   └── ...
│
├── next trips/
│   ├── ...
│   └── ...
│
└── tracks/
    ├── ...
    └── ...
```

Map these directly into the website:

```text
letter.txt
        ↓
01 — OUR STORY

memories/
        ↓
02 — MEMORIES

tracks/
        ↓
03 — SOUNDTRACK OF US

next trips/
        ↓
04 — PLACES WE STILL HAVE TO GO

Charlie Puth - See You Again.mp3
        ↓
Global / Intro / Ending soundtrack
```

Do not hard-code the contents of these folders into components.

Instead, create structured data references so assets can be replaced without changing the UI.

---

# 03. GLOBAL EXPERIENCE

The site should behave like a single continuous film rather than six disconnected webpages.

Recommended structure:

```text
ENTRY
  ↓
01 / OUR STORY
  ↓
02 / MEMORIES
  ↓
03 / SOUNDTRACK
  ↓
04 / PLACES WE STILL HAVE TO GO
  ↓
05 / TO BE CONTINUED
  ↓
FINAL / HAPPY BIRTHDAY, BHAI
```

The original information architecture already defines these chapters.

There should be **no conventional navbar**.

Instead use a tiny chapter indicator:

```text
01 / 06
OUR STORY
```

in the top-left.

And a tiny soundtrack control:

```text
♫  SOUNDTRACK
```

in the bottom-right.

These controls should feel like film-interface metadata rather than website navigation.

---

# 04. ENTRY SCREEN

## Visual

Full viewport.

Background:

```text
#0A0A0A
```

No image initially.

No navigation.

No giant logo.

Centered vertically and horizontally:

```text
FOR NAITIK

25.08.2026

A small archive of four years of bullshit.

ENTER
```

Typography:

- `FOR NAITIK` → Inter, 11px, uppercase, letter spacing 0.22em
- date → Inter, 12px
- main sentence → Cormorant Garamond, 28–34px
- ENTER → Inter, 11px uppercase

The `ENTER` interaction is intentionally required because browsers restrict autoplay audio until user interaction. The original design specifies the same entry ritual.

## ENTER interaction

On hover:

```text
ENTER
↓
OPEN ARCHIVE
```

Do not use a button that looks like a standard SaaS button.

Make it a text interaction with a thin line underneath.

Example:

```text
ENTER
────────
```

The line expands slightly on hover.

Click:

1. Start soundtrack if enabled.
2. Fade entry screen.
3. Transition into Story.
4. Reveal chapter indicator.
5. Begin ambient page movement.

---

# 05. OUR STORY

## IMPORTANT DESIGN DECISION

This section comes from `letter.txt`.

But **DO NOT make it look like a letter.**

No:

- paper background
- envelope
- handwritten page
- notebook
- centered letter card
- huge wall of text
- fake stationery
- "Dear Naitik..."

Instead:

## Make it feel like a CINEMATIC EDITORIAL STORY.

Think:

**documentary film + digital archive + editorial magazine + cinematic scroll.**

The words are personal.

The interface is cinematic.

---

# 06. OUR STORY — STRUCTURE

Each story beat becomes a **scene**.

Every scene contains some combination of:

```text
YEAR / LOCATION
TITLE
SHORT TEXT
IMAGE
SMALL METADATA
PAUSE
```

Example:

```text
2022
LJ UNIVERSITY

Five guys.
One college.
A ridiculous amount of memories.

[PHOTO]
```

Then the next scene doesn't immediately appear.

Give the user breathing room.

---

# 07. STORY SCROLL BEHAVIOUR

The story should feel like the camera is moving through memories.

### Scene 01

Almost entirely black.

Small metadata:

```text
2022
LJ UNIVERSITY
```

Then large text:

> Five guys.  
> One college.  
> A ridiculous amount of memories.

The text appears line-by-line.

Then the first image slowly enters.

---

### Scene 02

The image becomes larger.

Text moves to the side.

```text
THE FIVE

The beginning of something
we obviously didn't know
would last this long.
```

The image should have subtle scale movement:

```text
scale: 1.04 → 1
opacity: 0 → 1
```

---

### Scene 03

Class split.

Use a horizontal composition:

```text
IT                  AIML
YOU + NAITIK        THE OTHER THREE
```

But keep this subtle.

This is where the story visually communicates that the class split unintentionally brought the two closer.

---

# 08. STORY TIMELINE

Use the real beats from the existing story specification:

### 2022
LJ University / five-person group.

### Semester 1
Class split.

### Early friendship
Salangpur Hanuman Mandir.

### Semester 3
The drop.

### Canteen era
LD College / random days.

### Dharamshala
First major trip.

### December 2025
Porbandar.

### Fodara Dam
Use sparingly.

### Airport
Ahmedabad goodbye.

### Flight
Flight tracking sequence.

### Canada
Kitchener.

### Present
Near-daily conversations across countries.

The existing build guide defines this exact narrative progression.

---

# 09. STORY VISUAL LANGUAGE

Do not make every scene identical.

Use three major compositions.

## A. Fullscreen cinematic

```text
┌─────────────────────────────┐
│                             │
│         PHOTO               │
│                             │
│                             │
│  2022                       │
│  LJ UNIVERSITY              │
└─────────────────────────────┘
```

## B. Editorial split

```text
┌───────────────┬─────────────┐
│               │             │
│     IMAGE     │   2022      │
│               │             │
│               │   STORY     │
│               │             │
└───────────────┴─────────────┘
```

## C. Text-only pause

Sometimes remove all visuals.

Black screen.

Small sentence.

Then continue.

This is extremely important.

If every section has animation and photos, nothing feels important.

Silence creates emotional weight.

---

# 10. STORY TYPOGRAPHY

### Main display

**Cormorant Garamond**

Large emotional statements:

```text
72–110px desktop
40–56px mobile
```

### Body

**Inter**

```text
17–20px
line-height: 1.7
```

### Metadata

Inter:

```text
11–13px
uppercase
letter-spacing: 0.15–0.22em
```

Typography should follow the existing design system: Cormorant Garamond for display/emotional content and Inter for UI/body content.

---

# 11. MEMORIES

## Purpose

Story tells:

> what happened.

Memories tells:

> what it looked like.

This is the **visual heart of the website**.

The existing specification explicitly describes Memories as the visual archive and encourages imperfect candid photos.

---

# 12. MEMORIES PAGE INTRO

Don't immediately throw a grid of photos at the user.

Start with:

```text
02 / 06

MEMORIES

Some things are easier
to remember when you
can still see them.
```

Then the first image slowly enters.

---

# 13. MEMORY CATEGORIES

Read the `memories/` folder as an archive.

Organize into:

```text
THE BEGINNING
COLLEGE DAYS
RANDOM DAYS
DHARAMSHALA
PORBANDAR
BEFORE CANADA
```

If the actual files suggest different groupings, preserve the real asset organization rather than inventing categories.

---

# 14. MEMORY GALLERY DESIGN

Do NOT use a boring Pinterest grid.

Use an editorial collage.

Example:

```text
                 ┌─────────────┐
                 │             │
     ┌─────────┐ │    PHOTO    │
     │         │ │             │
     │  PHOTO  │ └─────────────┘
     │         │
     └─────────┘
                     ┌─────────┐
                     │         │
                     │ PHOTO   │
                     │         │
                     └─────────┘
```

Different image sizes.

Different aspect ratios.

Some images intentionally slightly misaligned.

Some photos should be fullscreen.

Some should appear as film-strip sequences.

Some should be tiny.

This makes it feel like a **real archive**, not an Instagram portfolio.

---

# 15. IMPERFECTION IS A FEATURE

Do not automatically:

- crop every image perfectly
- color-grade everything heavily
- sharpen everything
- remove blurry photos
- remove screenshots
- remove awkward photos

If an image is blurry but meaningful:

**keep it.**

If a photo looks stupid:

**keep it.**

If a screenshot tells part of the story:

**keep it.**

The original brief specifically calls for ugly, blurry and candid images because over-polishing would destroy the archive feeling.

---

# 16. LIGHTBOX

Clicking a photo opens a cinematic lightbox.

Background:

```text
rgba(0,0,0,0.96)
```

Controls:

```text
←
→
ESC
```

Optional caption at bottom.

Desktop:

```text
[previous]       IMAGE       [next]
```

Mobile:

Swipe left/right.

Tap outside → close.

ESC → close.

---

# 17. SOUNDTRACK OF US

## Concept

This page should feel like:

**Apple Music meets a personal music archive.**

Not a literal pixel-for-pixel Apple Music clone.

Use the **interaction language** people associate with modern music apps:

- large artwork
- album/track information
- clean rows
- playback controls
- progress bar
- active track state
- queue
- timeline
- compact player

But keep the visual identity of this website.

---

# 18. SOUNDTRACK INTRO

```text
03 / 06

SOUNDTRACK OF US

Some people give you memories.

Some people give you music.

You did both.
```

Then:

```text
2022
```

with the first collection.

---

# 19. TRACKS PAGE STRUCTURE

Organize tracks by friendship era:

```text
2022
────────────────────────

TRACK

TRACK

TRACK


2023 — 2024
────────────────────────

TRACK

TRACK


DHARAMSHALA
────────────────────────

TRACK

TRACK


2025 / BEFORE CANADA
────────────────────────

TRACK

TRACK


2026
────────────────────────

TRACK
```

This matches the existing intended soundtrack organization.

---

# 20. TRACK ROW DESIGN

Each track:

```text
┌────────────────────────────────────────────────────┐
│  01   [ART]   TRACK NAME          03:42       ▶   │
│               ARTIST / YEAR                       │
└────────────────────────────────────────────────────┘
```

On hover:

- row slightly brightens
- artwork scales 1.03
- play button appears
- metadata becomes more visible

Currently playing:

```text
01
[ART]
TRACK NAME
ARTIST
                    02:14 ━━━━━━━●━━ 03:42
```

Avoid giant colorful music-player gradients.

---

# 21. GLOBAL MUSIC PLAYER

A persistent player sits at the bottom.

Desktop:

```text
┌────────────────────────────────────────────────────────────┐
│ [ART] TRACK NAME      ◀  ▶  ▶│   ━━━━━●━━━━━    🔊       │
└────────────────────────────────────────────────────────────┘
```

Minimal height:

```text
64–72px
```

Background:

```text
#121212
```

with a subtle top border.

On mobile:

```text
[ART] TRACK
       ARTIST              ▶
```

Tap → expand player.

---

# 22. MUSIC PLAYER BEHAVIOUR

Required:

- Play
- Pause
- Next
- Previous
- Seek
- Volume
- Progress
- Current time
- Duration
- Track switching
- Persistent playback between sections
- Mobile controls

Use React state/context for the player.

Do not create a separate audio engine inside every track card.

Use one global audio controller.

---

# 23. LOCAL AUDIO

The existing folder contains:

```text
Charlie Puth - See You Again.mp3
```

If this is intentionally part of the private gift, treat it as a local audio asset.

Possible use:

### Option A — Intro

Start after ENTER.

### Option B — Ending

Reserve it for the final section.

### Option C — Track page

Display it as one of the soundtrack entries.

Do not assume which role it should have if the user has not decided.

The implementation should make the audio source configurable from:

```text
data/soundtrack.ts
```

rather than hard-coded.

---

# 24. PLACES WE STILL HAVE TO GO

This page should **NOT** look like a bucket list.

The concept is:

> **unfinished achievements.**

These are things you haven't done yet.

Therefore the page should feel like a **game save file / expedition log / achievement board**.

Not:

```text
TRAVEL DESTINATIONS
```

but:

```text
04 / 06

PLACES WE STILL HAVE TO GO

Dharamshala was only the beginning.
```

Then:

```text
PROGRESS: 01 / ?
```

---

# 25. THE ACHIEVEMENT CONCEPT

Each destination is an unfinished achievement.

For example:

```text
┌──────────────────────────────────────┐
│                                      │
│  ACHIEVEMENT 004                     │
│                                      │
│  TRIUND                              │
│                                      │
│  ○ NOT COMPLETED                     │
│                                      │
│  "We've already been to the          │
│   mountains once. We should          │
│   probably go back."                 │
│                                      │
│  STATUS        PENDING               │
│                                      │
└──────────────────────────────────────┘
```

The status should visually resemble a game achievement:

```text
○ PENDING
```

rather than:

```text
✕ NOT DONE
```

because the whole point is that these are waiting for the next chapter.

---

# 26. DESTINATION CARDS

Each location gets a large cinematic card.

### TRIUND

```text
ACHIEVEMENT 01

TRIUND

STATUS
PENDING

DIFFICULTY
???

REASON
We've already been to the mountains once.
We should probably go back.
```

### ANNAPURNA

More ambitious.

```text
ACHIEVEMENT 02

ANNAPURNA

STATUS
LOCKED

DIFFICULTY
EXTREME
```

### EVEREST BASE CAMP

```text
ACHIEVEMENT 03

EVEREST BASE CAMP

STATUS
PENDING

REQUIREMENT
Apparently one nine-day trip wasn't enough.
```

### K2

This should be treated almost humorously:

```text
ACHIEVEMENT 04

K2

STATUS
ABSURDLY PENDING

DIFFICULTY
????

REALISTICALLY
Let's talk about this one first.
```

The original travel section already establishes Triund, Annapurna, EBC and K2 as the future destinations.

---

# 27. ACHIEVEMENT VISUAL SYSTEM

Completed things from the past:

```text
● COMPLETED
```

Future things:

```text
○ PENDING
```

Very ambitious:

```text
◌ MAYBE SOMEDAY
```

This gives the entire page a progression system.

At the top:

```text
MEMORIES
████████████████████

FUTURE
██░░░░░░░░░░░░░░░░
```

Do not make this a literal percentage because the relationship isn't a game.

It's a visual metaphor.

---

# 28. DESTINATION INTERACTION

Desktop:

Scroll horizontally through large destination cards.

Mobile:

One destination per viewport.

On hover:

- image zooms slightly
- metadata fades in
- achievement indicator illuminates
- title shifts by a few pixels

Click:

Expand into a fullscreen destination scene.

---

# 29. OPTIONAL MAP

A map can be included, but it should be secondary.

Visited:

```text
●
```

Future:

```text
○
```

Do not make Google Maps the visual centerpiece.

The map should feel like:

```text
OUR ROUTE SO FAR
```

rather than a travel-planning application.

---

# 30. TO BE CONTINUED

This is the emotional climax.

Therefore:

**less UI.**

**less animation.**

**more silence.**

The original brief specifically calls for this section to become quieter and more minimal than everything before it.

Start with:

```text
05 / 06
```

Then:

```text
2022
```

fade.

```text
2025
```

fade.

```text
2026
```

fade.

Then:

```text
AHMEDABAD
        ↓
     CANADA
```

Then a quick sequence of photographs.

Then black.

Then:

```text
TO BE CONTINUED...
```

Pause.

Then:

```text
Because we've got
a lot more stupid shit to do.
```

---

# 31. FINAL PAGE

Extremely simple.

One beautiful real photograph.

No collage.

No huge animation.

No giant effects.

Centered:

```text
HAPPY BIRTHDAY, BHAI

25.08.2026

Ahmedabad → Canada

Same idiots.
Different countries.

See you in the next chapter.
```

Optional:

```text
↻ REPLAY FROM 2022
```

This matches the restrained final-screen direction already defined in the original specification.

---

# 32. COLOR SYSTEM

Use the existing palette as the foundation.

```css
--obsidian: #0A0A0A;
--charcoal: #121212;
--surface: #181818;

--text-primary: #F2F0EB;
--text-secondary: #A6A29B;
--text-muted: #68645F;

--amber: #C99A5B;
--mountain-green: #7F9489;
```

The amber and mountain green are **accents**, not primary UI colors.

Use approximately:

```text
85% black / charcoal
10% typography
4% photography
1% accent
```

The site should still look beautiful if the accent colors are removed.

---

# 33. TYPOGRAPHY SYSTEM

## Display

Cormorant Garamond.

Use for:

- chapter titles
- emotional statements
- major quotes
- destination names
- large story text

## Interface

Inter.

Use for:

- buttons
- metadata
- navigation
- dates
- captions
- track information
- statuses

## Optional handwritten font

Caveat.

Only for tiny contextual notes.

Never use it for paragraphs.

---

# 34. BUTTON SYSTEM

There should be very few conventional buttons.

### Primary action

```text
ENTER
────────
```

### Secondary

```text
REPLAY
────────
```

### Text controls

```text
PREVIOUS
NEXT
CLOSE
```

### Music controls

Use Lucide icons:

- Play
- Pause
- SkipBack
- SkipForward
- Volume2
- X
- ChevronLeft
- ChevronRight

No giant circular glossy buttons.

---

# 35. BORDERS

Use subtle borders:

```css
border-color: rgba(242, 240, 235, 0.10);
```

Hover:

```css
rgba(242, 240, 235, 0.20)
```

Never use thick white borders.

---

# 36. IMAGE TREATMENT

Images are the primary design material.

Use:

- natural contrast
- subtle warm treatment
- very light grain
- slight cinematic shadow

Do not use heavy filters.

Recommended:

```text
grain: 2–5%
image scale on reveal: 1.03 → 1
transition: 1.2–1.8s
```

The original guide recommends WebP/AVIF optimization, Next.js Image, lazy loading and a subtle grain layer.

---

# 37. GRAIN

Global fixed overlay:

```css
pointer-events: none;
position: fixed;
inset: 0;
opacity: 0.025;
```

Use a tiny noise texture.

Do not make the grain obvious.

The user should feel it rather than notice it.

---

# 38. ANIMATION SYSTEM

Use:

**Framer Motion**

for:

- page transitions
- image reveals
- text reveals
- opacity
- scale
- stagger
- chapter transitions

Use:

**Lenis**

for smooth scrolling.

These libraries are already specified in the project stack.

---

# 39. MOTION PRINCIPLES

Every animation must have a reason.

Good:

```text
opacity 0 → 1
y 20px → 0
scale 1.04 → 1
blur 8px → 0
```

Bad:

```text
bounce
spin
particle explosion
neon glow
random floating objects
```

The site is cinematic.

Not a motion-design showcase.

---

# 40. SCROLL FEEL

Lenis should create smooth movement, but don't make it excessively slow.

Suggested:

```text
duration: ~1.0
wheelMultiplier: ~0.8–1
smoothWheel: true
```

The scroll should feel weighted, not sluggish.

---

# 41. RESPONSIVE DESIGN

Desktop:

```text
1440+
```

Laptop:

```text
1024–1439
```

Tablet:

```text
768–1023
```

Mobile:

```text
320–767
```

The existing guide explicitly requires mobile to be intentionally composed rather than being a squeezed desktop version.

---

# 42. MOBILE STORY

Mobile Story becomes:

```text
FULLSCREEN SCENE
       ↓
TEXT
       ↓
IMAGE
       ↓
PAUSE
       ↓
NEXT SCENE
```

No side-by-side layouts.

No tiny text.

No complicated horizontal interactions.

---

# 43. MOBILE MEMORIES

Use:

```text
1 image
2 image
1 image
2 image
```

sequences.

Allow horizontal swipe galleries.

Lightbox should be swipe-first.

---

# 44. MOBILE SOUNDTRACK

Track cards become vertical.

Example:

```text
┌──────────────────┐
│                  │
│      ART         │
│                  │
└──────────────────┘

TRACK NAME
ARTIST

──────────────
        ▶
```

Persistent mini-player at bottom.

Tap → expanded player.

---

# 45. MOBILE FUTURE PAGE

One destination per screen.

```text
[IMAGE]

ACHIEVEMENT 01

TRIUND

○ PENDING

We've already been
to the mountains once.

[VIEW]
```

Swipe to next.

---

# 46. TECH STACK

Use:

```text
Next.js 15+
React
TypeScript
Tailwind CSS
Framer Motion
Lenis
Lucide React
```

No backend.

No database.

No authentication.

No unnecessary API.

Static personal website.

This follows the existing technical specification.

---

# 47. RECOMMENDED PROJECT STRUCTURE

```text
naitik-birthday/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── Intro.tsx
│   ├── ChapterIndicator.tsx
│   ├── GlobalMusicPlayer.tsx
│   ├── Story/
│   │   ├── StorySection.tsx
│   │   ├── StoryTimeline.tsx
│   │   ├── StoryScene.tsx
│   │   └── StoryImage.tsx
│   │
│   ├── Memories/
│   │   ├── MemoryGallery.tsx
│   │   ├── MemoryGrid.tsx
│   │   ├── MemoryStrip.tsx
│   │   └── Lightbox.tsx
│   │
│   ├── Soundtrack/
│   │   ├── Soundtrack.tsx
│   │   ├── TrackRow.tsx
│   │   ├── TrackArtwork.tsx
│   │   └── Player.tsx
│   │
│   ├── Future/
│   │   ├── FutureSection.tsx
│   │   ├── AchievementCard.tsx
│   │   ├── DestinationScene.tsx
│   │   └── FutureMap.tsx
│   │
│   ├── Ending/
│   │   ├── Continued.tsx
│   │   ├── PhotoMontage.tsx
│   │   └── FinalScreen.tsx
│   │
│   └── ui/
│       ├── TextReveal.tsx
│       ├── ImageReveal.tsx
│       ├── Divider.tsx
│       └── MagneticLink.tsx
│
├── data/
│   ├── story.ts
│   ├── memories.ts
│   ├── soundtrack.ts
│   └── destinations.ts
│
├── public/
│   ├── images/
│   │   ├── story/
│   │   ├── memories/
│   │   ├── dharamshala/
│   │   ├── porbandar/
│   │   ├── airport/
│   │   └── mountains/
│   │
│   └── audio/
│
└── README.md
```

---

# 48. DATA ARCHITECTURE

Never put content directly inside components.

Example:

```ts
export const story = [
  {
    year: "2022",
    location: "LJ UNIVERSITY",
    title: "The Beginning",
    text: "...",
    image: "/images/story/01.jpg",
  },
];
```

Memories:

```ts
export const memories = [
  {
    category: "The Beginning",
    images: [
      "/images/memories/01.webp",
      "/images/memories/02.webp",
    ],
  },
];
```

Soundtrack:

```ts
export const tracks = [
  {
    title: "...",
    artist: "...",
    year: "2022",
    era: "2022",
    artwork: "/images/soundtrack/01.webp",
    audio: "/audio/01.mp3",
    memory: "...",
  },
];
```

Destinations:

```ts
export const destinations = [
  {
    name: "Triund",
    status: "pending",
    difficulty: "...",
    image: "/images/mountains/triund.webp",
    note: "...",
  },
];
```

This allows the content to evolve without touching UI code.

---

# 49. PERFORMANCE

Do not load every photo on initial page load.

Use:

- Next/Image
- lazy loading
- responsive image sizes
- WebP/AVIF
- compressed thumbnails
- full-resolution images only when required
- preload only first hero assets

The original specification explicitly requires avoiding loading every full-resolution image on initial paint.

---

# 50. ACCESSIBILITY

Required:

- alt text
- keyboard navigation
- visible focus
- ESC lightbox close
- accessible player controls
- readable contrast
- reduced-motion mode
- semantic headings

If:

```css
prefers-reduced-motion: reduce
```

then:

- disable parallax
- remove smooth transitions
- remove heavy reveals
- reduce animation duration

---

# 51. CHAPTER INDICATOR

Top-left:

```text
01 / 06
OUR STORY
```

When entering Memories:

```text
02 / 06
MEMORIES
```

Soundtrack:

```text
03 / 06
SOUNDTRACK OF US
```

Future:

```text
04 / 06
PLACES WE STILL HAVE TO GO
```

To Be Continued:

```text
05 / 06
TO BE CONTINUED
```

Final:

```text
06 / 06
```

Keep it tiny.

It should almost feel like camera metadata.

---

# 52. TRANSITION BETWEEN CHAPTERS

Do not use standard page routing animations.

Instead:

```text
Current chapter
      ↓
fade into black
      ↓
new chapter number
      ↓
new title
      ↓
first visual
```

Duration:

```text
700ms–1400ms
```

depending on context.

The emotional sections should transition slower.

---

# 53. DESIGN TOKENS

Spacing:

```text
4
8
12
16
24
32
48
64
96
128
160
```

Border radius:

Use very little.

```text
0px
4px
8px
```

Photography may have:

```text
2–8px
```

Do not make the website look like a rounded SaaS dashboard.

---

# 54. WHAT THE SITE SHOULD NEVER LOOK LIKE

Never turn it into:

- a wedding website
- a Valentine's website
- a Canva birthday template
- an Instagram profile
- a portfolio
- a startup landing page
- a gaming UI
- a travel booking website
- a scrapbook overloaded with stickers
- a neon cyberpunk website
- a generic dark-mode dashboard

The emotional language must remain:

**archive + documentary + friendship + memory + future.**

---

# 55. IMPLEMENTATION PHASES

## PHASE 1 — FOUNDATION

Build:

- Next.js
- TypeScript
- Tailwind
- global fonts
- color system
- responsive system
- Lenis
- global grain
- chapter indicator
- global music controller
- transition system

No page-specific polish yet.

---

## PHASE 2 — OUR STORY

Build:

- Entry screen
- Story scene system
- Text reveals
- Image reveals
- timeline
- scene transitions
- responsive story layout
- content loading from `letter.txt` / converted data

Do not make it look like a letter.

---

## PHASE 3 — MEMORIES

Build:

- category system
- collage layout
- fullscreen images
- lightbox
- keyboard navigation
- mobile swipe
- image loading
- photo captions

Source:

```text
memories/
```

---

## PHASE 4 — SOUNDTRACK

Build:

- Apple Music-inspired track interface
- artwork
- track rows
- era grouping
- global player
- progress
- volume
- next/previous
- mobile player
- local audio support

Source:

```text
tracks/
```

and configured local audio assets.

---

## PHASE 5 — FUTURE ACHIEVEMENTS

Build:

- destination scenes
- achievement system
- pending states
- mountain imagery
- optional map
- desktop horizontal scroll
- mobile vertical sequence

Source:

```text
next trips/
```

---

## PHASE 6 — ENDING

Build:

- 2022 → 2025 → 2026 sequence
- photo montage
- black-screen pause
- TO BE CONTINUED
- final birthday screen
- replay button

---

## PHASE 7 — POLISH

Perform:

- typography tuning
- animation tuning
- image optimization
- mobile refinement
- spacing refinement
- music behaviour
- loading states
- reduced motion
- accessibility
- Safari testing

---

## PHASE 8 — QA

Test:

### Desktop
- Chrome
- Safari
- Firefox

### Mobile
- iPhone Safari
- Android Chrome

Check:

- no horizontal overflow
- no broken images
- no layout jumps
- audio works
- player persists
- lightbox works
- keyboard navigation works
- mobile scrolling feels natural
- reduced-motion mode works
- first paint is fast

---

# 56. FINAL EXPERIENCE

The complete emotional progression should be:

```text
ENTRY
        ↓
"what the fuck is this?"
        ↓
OUR STORY
        ↓
"oh shit, I remember this."
        ↓
MEMORIES
        ↓
"look at these idiots."
        ↓
SOUNDTRACK
        ↓
"this song takes me back."
        ↓
PLACES
        ↓
"we still haven't done these."
        ↓
TO BE CONTINUED
        ↓
quiet
        ↓
HAPPY BIRTHDAY, BHAI
```

That is the experience.

Not:

> "Here is a beautiful birthday website."

But:

> **"Here is four years of our life. You can walk through it."**

---

# 57. FINAL CREATIVE RULE

If a design decision makes the website **prettier but less personal**, reject it.

If a design decision makes it slightly imperfect but **more like the two of you**, keep it.

The website should not feel like a designer created a friendship website.

It should feel like **someone preserved a friendship and happened to know how to build websites.**

That distinction is the entire project.