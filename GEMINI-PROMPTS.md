# JE Learning Tools: Gemini image prompts

Generate each image in Gemini, then save it with the exact filename and folder shown. Send them to Claude to push. Until an image exists, its card shows the subject's colour gradient and line icon. Each image appears as soon as its file is in place.

Save as JPG (the icon as PNG), about 1600 px wide, ideally under 300 KB (squoosh.app does this in seconds).

## The house style

Every card picture uses the same recipe, so the site reads as one set. Paste the style line for the subject at the end of each prompt.

| Subject | Background for the style line |
|---|---|
| Latin | deep rose red (#e0475b) fading to dark crimson (#9b1c3a) |
| French | bright blue (#4f8bff) fading to royal blue (#2343c4) |
| Geography | fresh green (#2fc18c) fading to deep teal (#0b7a63) |
| English & Pre-test | soft violet (#a07bff) fading to deep purple (#5b35c9) |
| Across subjects | warm amber (#ffb340) fading to orange (#ea6a12) |
| New arrivals | sky cyan (#3cc3e6) fading to blue (#1c6fd0) |

> Style: one photorealistic 3D object, centred and floating, on a smooth seamless gradient background of [BACKGROUND FROM THE TABLE], soft studio lighting from the upper left, a gentle soft shadow beneath, clean and minimal like an Apple product page, generous empty space around the object. No text, letters, numbers, logos or people anywhere. Landscape 4:3.

---

## 1. Site icon

### img/icon.png
A rounded-square app icon: a single closed hardback book standing upright, cream pages, deep navy cloth cover with a thin gold band, photorealistic 3D, soft studio light, on a plain white background. No text, letters or logos. Square 1:1, 1024 px.

## 2. Hero (optional)

### img/hero.jpg
Sits under the search bar. Landscape 21:8.

A row of seven floating photorealistic 3D objects evenly spaced across a seamless pale grey-white studio background: a white marble Corinthian column capital, a golden croissant, a small brass globe, a fountain pen, a stack of three hardback books, a wooden puzzle cube, and a vintage film reel. Soft studio lighting from above, gentle shadows, clean and minimal like an Apple product page, lots of empty space. No text, letters, numbers, logos or people.

## 3. Subject pictures

Each card uses its subject's picture until it has its own. New repos added by the hourly check use the New arrivals picture.

### img/shelves/latin.jpg
A white marble Corinthian column capital. (Latin style line)

### img/shelves/french.jpg
A golden, flaky croissant. (French style line)

### img/shelves/geography.jpg
A small brass and glass globe on a slim stand. (Geography style line)

### img/shelves/english.jpg
An open hardback dictionary with pages fanning slightly. (English style line)

### img/shelves/general.jpg
A brass orrery with polished planets. (Across subjects style line)

### img/shelves/new.jpg
A small parcel wrapped in brown paper and tied with string. (New arrivals style line)

## 4. A picture for each tool

Save in img/tools/. The filename is the tool's id from links.json.

### Latin (Latin style line)
- **img/tools/fuga-romana.jpg**: a chunky cube-built Roman helmet made of small blocks, like voxel art.
- **img/tools/ce-wordlist.jpg**: a small wooden card-index drawer, pulled half open, full of cards.
- **img/tools/urbs-sepulta.jpg**: a terracotta oil lamp with a small glowing flame.
- **img/tools/bass-psl.jpg**: a single hardback textbook standing slightly open.
- **img/tools/translation-tutor.jpg**: a wooden wax writing tablet with a bronze stylus resting on it.
- **img/tools/bibliotheca.jpg**: a miniature domed library building in white stone, like an architectural model.
- **img/tools/ad-villam.jpg**: a miniature Roman villa with a red-tiled roof, like an architectural model.
- **img/tools/revision-page.jpg**: an open exercise book with squared paper and a fountain pen lying across it.

### French (French style line)
- **img/tools/french-verbs.jpg**: a small copper saucepan with a wooden spoon.
- **img/tools/french-mini-games.jpg**: a small Eiffel Tower model in brushed metal.
- **img/tools/joyeux-noel.jpg**: a small wooden sleigh, painted red with gold runners, carrying one wrapped present.
- **img/tools/le-petit-bistro.jpg**: a café crème in a white cup and saucer with a sugar cube.

### Geography (Geography style line)
- **img/tools/rivers.jpg**: a single smooth river pebble with a thin trickle of water running over it.

### English & Pre-test (English & Pre-test style line)
- **img/tools/vocabulary.jpg**: a small tower of stacked wooden blocks.
- **img/tools/vr-nvr.jpg**: a small white space capsule with a round porthole.
- **img/tools/pedantry.jpg**: a polished silver butler's bell.
- **img/tools/net-to-cube.jpg**: a flat white paper net of six squares half folded into a cube.
- **img/tools/cryptics.jpg**: a brass submarine porthole.
- **img/tools/lexicon-isle.jpg**: a tiny island with one palm tree and a lighthouse, like a model.
- **img/tools/synonym-studio.jpg**: a fan of paint colour swatch cards.
- **img/tools/word-jumble.jpg**: a small pile of blank wooden letter tiles.
- **img/tools/pretest-practice.jpg**: a small stopwatch resting on a closed exam booklet.

### Across subjects (Across subjects style line)
- **img/tools/ludus.jpg**: a gold trophy cup.
- **img/tools/explainers.jpg**: a vintage film reel.

---

A new tool added later with no picture uses its subject's picture. To give it its own, save it as img/tools/ + its id + .jpg, or set its Picture field in the Librarian editor.
