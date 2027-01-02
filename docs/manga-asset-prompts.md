# Manga chapter: image prompts

Images that turn the homepage into one manga chapter: a café nobody can find online, and the rabbit heroine who makes it visible using your services. The words for each scene are in [manga-copy.md](manga-copy.md).

## What to make first

Still to make: **22** (the ending). Everything else is done and in use. The first service drawings (09 to 16) were replaced by 23 to 30.

Page 6 (prices) needs no new image.

## How to make them

1. **Make 01 first** and compare it with your current mascot. Redo it until the face matches, because every later image copies it.
2. **Attach the reference images** named above each prompt, using a generator that accepts them. Filenames in the notes are shortened: `ref-heroine` means `01-ref-heroine.png`.
3. **Use the largest size available**: at least 2,400 px on the long side for 16:9, and 1,600 px for the others. Save as PNG.
4. **Keep the green background** on the cut-outs. I remove it when I prepare the files.
5. **Reject any image that contains writing.** Your site is in three languages, so all text has to come from the site.
6. **Keep the design your own.** Use other manga as inspiration for energy and layout, but attach only your own characters as references.
7. **Put the files in a `manga-raw/` folder** at the root of the project with the names below. Not in `public/`: I'll compress them before they go there.

## What you don't need to make

- The cover's title logo, badge, credit, barcode, plus all speech bubbles, sound effects, panel borders, speed lines, dots, ink wipes and the electric lime colour: I'll draw these in code so they can animate and be translated.
- Your logo, the paper plane pose and the peeking pose: they are already in the project and will be reused.

## Step 1: character references

Make these two first. They are not shown on the site; they keep the faces the same in every other image.

### 01-ref-heroine.png

16:9 · cut-out on green · Attach `public/manga/heroine-arrives.webp` and `public/manga/mascot-paperplane.webp`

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

The website hero, built like a real manga volume cover: white background, red and black ink exploding around the figures, a corner badge, a credit and the 3D title "Too good to stay invisible." across the middle. The heroine stands alone in the centre, reaching out at the reader from behind the title.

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
Explosive manga volume cover figure in full colour: the heroine lunges straight out of the picture toward the viewer, extreme foreshortening, one huge open hand reaching to grab the viewer in the foreground, fingers spread, her face behind it wide-eyed and determined, hood ears whipping back, hoodie torn into ragged brush-like ends by the wind. Upper body only, filling the frame, seen slightly from above. Painted colour: natural skin, black clothes with deep blue-grey highlights, electric lime (#C6FF00) light along the edges.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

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

## Pages 2, 3 and 4: the services

These eight replace the first service drawings (09 to 16), which showed metaphors instead of the work. Each one shows a real moment with the thing the client receives. Keep 4:3 for all except 28, which is wide.

If the faces drift, attach the reference again and ask for "the same character". If a screen or paper has fake writing on it, ask for "plain grey bars instead of writing".

### 23-service-websites.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

Website creation: a finished site on a laptop and a phone.

```text
The heroine and the café owner stand side by side behind the café counter. She turns an open laptop towards us and he leans in, delighted. The laptop screen is large, faces the viewer and clearly shows a finished website: a wide photo of the café at the top, three small photo blocks below it and one solid button. A phone standing next to the laptop shows the same website in a narrow version.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 24-service-video.png

4:3 · full picture · Attach `ref-heroine`

Short videos: a vertical video being edited.

```text
The heroine sits at a desk editing a short video. Seen over the desk from the front corner, a large monitor faces the viewer: a tall vertical video frame in the middle shows coffee being poured into a cup, with a simple play triangle on it, and a row of small clip thumbnails runs along the bottom of the screen like an editing timeline. She holds up a phone that shows the same vertical video, checking the result. Headphones around her neck.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 25-service-strategy.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

Marketing strategy: a 90-day plan on the table.

```text
High angle view of a café table covered by one large planner sheet divided into three columns, one for each month, each a grid of empty squares. Small cards with simple symbols are placed on it: a camera, a heart, a megaphone, a coin, a calendar page. The heroine places the next card with one hand, and the café owner sits opposite, pointing at a square and nodding. Two coffee cups at the edge of the table.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 26-service-automation.png

4:3 · full picture · Attach `ref-heroine` and `ref-owner`

Automation: a phone that replies while the owner works.

```text
The café owner happily serves a coffee to a customer at the counter, with both hands busy. In the foreground, his phone stands on the counter, facing the viewer, and answers messages without him: the screen shows a column of blank message bubbles, the last one with a check mark. A small row of three simple symbols floats above the phone, joined by thin arrows: an envelope, a check mark, a calendar page. The heroine leans on the counter beside the phone, giving a relaxed thumbs up.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes. The café owner is the same character as in the attached reference: a man in his fifties with short grey hair, a moustache, rolled-up shirt sleeves and a plain dark apron.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 27-service-seo.png

4:3 · full picture · Attach `ref-heroine`

SEO: the café found first on a map.

```text
On a town street in daylight, the hand of a passer-by in the foreground holds up a phone that faces the viewer. The screen shows a simple street map with one large map pin, and under it a list of three results: the first is bigger, with a small photo of the café and five stars, the other two are plain grey bars. Behind the phone, across the street, is the same café with its striped awning and customers walking in. The heroine stands at the café door, waving them in.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 28-service-ai.png

16:9 · full picture · Attach `ref-heroine`

AI visibility: an AI assistant recommending the café.

```text
A young woman sits on a sofa at home and asks her phone for advice. The phone is large in the foreground and faces the viewer: a chat screen with a small four-point sparkle symbol at the top, one short grey bar as her question, and below it an answer card with a photo of the café, a map pin and five stars. She smiles, already reaching for her coat. The heroine sits on the back of the sofa, looking over her shoulder at the answer with a proud half-smile.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 16:9.
```

### 29-service-identity.png

4:3 · full picture · Attach `ref-heroine`

Logo and identity: one logo on everything.

```text
The heroine draws at a desk with a pen on a graphics tablet, looking up at us. On the wall behind her is a large sheet with one simple logo: a coffee cup inside a circle, next to three plain colour swatches in black, grey and white. The same cup-in-a-circle logo is repeated exactly on a paper cup, a folded apron, a paper bag, a small round shop sign and a stack of cards arranged around her on the desk.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

### 30-service-print.png

4:3 · full picture · Attach `ref-heroine`

Print design: menus and cards fresh from the printer.

```text
Inside a small print shop, the heroine holds up a freshly printed folded menu and checks it closely. A printing machine beside her delivers a neat stack of identical sheets. On the table in front of her are tidy piles of finished pieces: business cards, folded menus, flyers, a roll of round stickers and a small window sign. Every piece has the same simple symbol, a coffee cup inside a circle, and plain grey bars instead of writing.

The heroine is the same character as in the attached reference: a woman in her early twenties wearing an oversized black hoodie whose fitted hood has two long rounded rabbit ears, black hair with short blunt bangs and long side locks, very large black eyes with a white jagged starburst highlight that extends past the outer corners, a tiny four-point star on the bridge of her nose, a calm confident half-smile, wide black knee-length shorts and simple black ankle shoes.

Black and white manga ink illustration, crisp pen linework with varied line weight, large areas of solid black, sparse hatching, light halftone screentone for greys, high contrast, professional printed manga quality. A calm, believable everyday scene with realistic objects and correct hands, not a fantasy or a metaphor: no giant objects, no magic, no swirling lines, no speed lines. The service must be understood in one second. Only black, white and neutral grey in the artwork.

Full scene filling the whole image edge to edge. Put the faces and the most important object in the upper two thirds, inside the central 45% of the width, because phones crop the sides. Keep the lower third dark and simple, with no important detail: the title and price are printed there.

No text, no letters, no numbers, no logos of real brands, no speech bubbles, no sound effects, no panel borders, no frame, no watermark, no signature. Wherever writing would normally appear, on screens, paper or signs, draw plain grey bars or simple symbols instead.

Aspect ratio 4:3.
```

## Page 5: how we work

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

## Page 7: the last page, and the questions below it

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
