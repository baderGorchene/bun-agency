# Manga chapter: image prompts

22 images that turn the homepage into one manga chapter: a café nobody can find online, and the rabbit heroine who makes it visible using your services. The words for each scene are in [manga-copy.md](manga-copy.md).

## What to make first

Images 01 to 21 are done and in use. Still to make: **22** (the ending), and a better **13** if you can (the first one has an extra hand inside the lens).

Pages 5 (concept projects) and 7 (prices) need no new images.

## How to make them

1. **Make 01 first** and compare it with your current mascot. Redo it until the face matches, because every later image copies it.
2. **Attach the reference images** named above each prompt, using a generator that accepts them. Filenames in the notes are shortened: `ref-heroine` means `01-ref-heroine.png`.
3. **Use the largest size available**: at least 2,400 px on the long side for 16:9, and 1,600 px for the others. Save as PNG.
4. **Keep the green background** on the cut-outs. I remove it when I prepare the files.
5. **Reject any image that contains writing.** Your site is in three languages, so all text has to come from the site.
6. **Keep the design your own.** Use other manga as inspiration for energy and layout, but attach only your own characters as references.
7. **Put the files in a `manga-raw/` folder** at the root of the project with the names below. Not in `public/`: I'll compress them before they go there.

## What you don't need to make

- The cover's title logo, badge, credit, barcode and ink swirls, plus all speech bubbles, sound effects, panel borders, speed lines, dots, ink wipes and the vermilion colour: I'll draw these in code so they can animate and be translated.
- Your logo, the paper plane pose, the peeking pose and the three concept project images: they are already in the project and will be reused.

## Step 1: character references

Make these two first. They are not shown on the site; they keep the faces the same in every other image.

### 01-ref-heroine.png

16:9 · cut-out on green · Attach `public/hero-lapainit.png` and `public/mascot-paperplane.png`

```text
Character reference sheet of the heroine: four full-body standing views in a row, evenly spaced and not overlapping: front, three-quarter, side and back. Same height, same outfit and same proportions in all four, neutral relaxed pose.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 16:9.
```

### 02-ref-owner.png

16:9 · cut-out on green · Attach `ref-heroine` for the drawing style only

```text
Character reference sheet of a café owner: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron, kind and slightly tired face. Three full-body standing views in a row: front, three-quarter and side, plus two head close-ups: worried and delighted. Match the line style of the attached image, but do not include the rabbit-hooded woman.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 16:9.
```

## The cover

The website hero, built like a real manga volume cover: white background, red and black ink exploding around the figures, a corner badge, a credit and the 3D title "Too good to stay invisible." across the middle. She reaches down from above the title, and he reaches up from below it. These two are the only images in colour.

### 03-cover-cafe.png

3:4 · full picture · Already made, nothing to do

```text
A small corner café at night, drawn alone on solid black, with awning, big windows and outdoor tables.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Keep the important subject in the central 60% so the sides can be cropped on phones.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 3:4.
```

### 04-cover-heroine-colour.png

3:4 · cut-out on green · Attach `ref-heroine`

```text
Explosive manga volume cover figure in full colour: the heroine lunges straight out of the picture toward the viewer, extreme foreshortening, one huge open hand reaching to grab the viewer in the foreground, fingers spread, her face behind it wide-eyed and determined, hood ears whipping back, hoodie torn into ragged brush-like ends by the wind. Upper body only, filling the frame, seen slightly from above. Painted colour: natural skin, black clothes with deep blue-grey highlights, vermilion (#F04422) light along the edges.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Full-colour manga volume cover illustration, bold black ink outlines of varied weight, painterly brush shading, dramatic light, high contrast, professional printed quality.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 3:4.
```

### 05-cover-owner-colour.png

3:4 · cut-out on green · Attach `ref-owner` and `cover-heroine-colour`

```text
Second figure for the same manga volume cover, in full colour: the café owner sinks into swirling black ink and reaches up with one large foreshortened open hand, fingers spread. He is turning invisible: his lower half dissolves into pale, ghostly brush strokes, while his face and hand are still solid. Hopeful, desperate expression, looking up at someone above the frame. Seen from above. Match the painting style of the attached cover figure.

The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Full-colour manga volume cover illustration, bold black ink outlines of varied weight, painterly brush shading, dramatic light, high contrast, professional printed quality.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 3:4.
```

## Page 1: the problem

A good shop that nobody can find online. This leads into who you help.

### 06-cafe-empty.png

16:9 · full picture · No reference needed

```text
Interior of a small neighbourhood corner café with a wooden counter, an espresso machine, four small round tables, a big front window and a glass door, seen from behind the tables toward the window. It is open but completely empty: clean cups stacked, chairs neatly tucked in, long shadows across the floor. Outside the window, silhouettes of passers-by walk past looking at their phones. Quiet, lonely mood. Nobody inside.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Keep the important subject in the central 60% so the sides can be cropped on phones.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 16:9.
```

### 07-owner-worried.png

4:5 · cut-out on green · Attach `ref-owner`

```text
The owner from the waist up, leaning on his elbows, chin in one hand, staring at a silent smartphone lying face up in front of him, small worry lines, one drop of sweat.

The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:5.
```

### 08-heroine-arrives.png

1:1 · cut-out on green · Attach `ref-heroine`

```text
The heroine bursts forward as if breaking through a wall of paper: upper body and one leg coming through, torn white paper edges around her, paper scraps flying, one fist forward, fierce excited grin.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 1:1.
```

## Page 2: the new front door (website creation)

The left panel of page 2. A real web page appears on the board she holds.

### 09-build-website.png

1:1 · cut-out on green · Attach `ref-heroine`

```text
The heroine, full body, stands behind a very large blank white rectangular board that is wide enough to fill most of the image, holding its top edge with both hands and looking over it. The board faces the viewer perfectly straight on, with no tilt and no perspective, a thin black outline and a completely empty surface. A hammer and a roll of tape hang from her belt, and a pencil is tucked behind one hood ear.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 1:1.
```

## Pages 3 and 4: the services

Each service becomes a special move in its own panel, with its name, price and link drawn by the site.

### 10-service-video.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine swings an enormous film clapperboard like a sword, and a long strip of vertical phone-shaped film frames whirls around her, each frame empty. Radial speed lines behind her.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 11-service-strategy.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine as a war-room strategist, leaning over a huge table map of a small town, pushing a rabbit-shaped chess piece toward a tiny café. Small blank flags mark a route across the map. A single hanging lamp lights the scene from above; deep black surroundings.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 12-service-automation.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine relaxes in a chair with her feet up and a cup of coffee while a dozen small round rabbit-eared robots work around her: catching flying envelopes, sorting them into pigeonholes, ringing a bell, carrying a blank calendar. Busy, funny and precise.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 13-service-seo.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine crouches on a rooftop at night, holding a giant magnifying glass over a maze of dark streets. Through the lens, one small café shines bright white with a blank map pin floating above it. The rest of the town stays black. Only two hands in the whole image, both holding the handle. Nothing inside the lens except the small glowing café, seen larger through the glass.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 14-service-ai.png

16:9 · full picture · Attach `ref-heroine`

```text
The heroine stands small in front of a colossal, calm robot oracle made of smooth plates and floating rings. She holds up a blank card, and the robot bends down to read it, one huge finger pointing at a tiny glowing café in the distance. Awe and scale.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 16:9.
```

### 15-service-identity.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine in a samurai stance, slashing with a giant ink brush as tall as she is. The stroke leaves a sweeping arc of thick black ink across the white background, with splashes and droplets. Energetic calligraphy feeling, plenty of white space.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 16-service-print.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine spins in the centre of a tornado of blank business cards, folded menus, flyers, labels and posters, throwing cards from between her fingers like ninja stars. Some papers fly very close to the viewer. All paper is blank.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

## Page 6: how we work

Discovery, Direction, Production and Go live as a classic four-panel comic. Make all four the same size.

### 17-process-1-discovery.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

```text
The heroine and the owner on a video call, seen side by side in one image divided by a jagged diagonal line: she listens and takes notes in a notebook, he explains with both hands moving.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 18-process-2-direction.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

```text
The heroine and the owner stand in front of a wall covered in blank sketches, fabric swatches and sticky notes joined by string. She points at one; he nods with a hand on his chin.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 19-process-3-production.png

4:3 · full picture · Attach `ref-heroine`

```text
The heroine works intensely at a desk at night, face lit from below by a laptop seen from behind, hands blurred with speed, crumpled paper and coffee cups around her, dramatic close angle.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

### 20-process-4-golive.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

```text
The heroine and the owner press one big round button together, light exploding upward from it, both faces thrilled, hair and hood ears blown back.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the main subject in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 4:3.
```

## Page 8: the last page, and the questions below it

Reactions for the FAQ, then the ending behind "Chapter 2 is yours."

### 21-heroine-reactions.png

1:1 · cut-out on green · Attach `ref-heroine`

```text
Four small, cute, simplified big-head versions of the heroine in a two-by-two grid with wide empty gaps between them: top left thinking with a finger on her chin, top right shocked with hands on her cheeks, bottom left giving a thumbs up and winking, bottom right shrugging.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Isolated on a perfectly flat, solid, pure green background (#00FF00), with no shadow, no floor, no gradient and no green inside the artwork. The whole subject is inside the frame with clear space around it, unless stated otherwise.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 1:1.
```

### 22-ending.png

16:9 · full picture · Attach `ref-heroine`, `ref-owner` and `cafe-empty`

```text
The same café as in the attached interior, now in bright morning light. The glass door swings open and the first customer steps in, holding a phone. The owner straightens up behind the counter with a delighted smile. In the foreground the heroine walks out of the scene, seen from behind, one hand raised in a casual goodbye. Warm, hopeful mood, with a large calm white area at the top.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. Dynamic action-manga storytelling: dramatic camera angle, strong foreshortening, visible motion lines, tight cropping, exaggerated expression. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Keep the important subject in the central 60% so the sides can be cropped on phones.

No text, no letters, no numbers, no logos, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature.

Aspect ratio 16:9.
```
