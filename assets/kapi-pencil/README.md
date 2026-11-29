# Colored-pencil artwork

Generated with the built-in image-generation tool using the user's approved colored-pencil garden mockup as the visual reference. No vocabulary, progress, inventory, price or unlock data is changed.

## Production prompt

"Production 1536x1024 transparent animation sprite sheet, exactly 3 columns by 2 rows of equal 512px cells. Preserve the approved orange fuzzy capy, orange fruit, broad flower/grass island, visibly colored-pencil strokes and soft brown sketched contours. Entire character within each cell, aligned at the same scale and ground level. No text, UI, grid or background. True transparency outside the character and grass. Exactly two front paws, no duplicate limbs."

Variant directions:
- default: raise one paw, wave, smile.
- sunglasses / sunglasses-mint / sunglasses-rose: raise paw, lower glasses, wink, replace glasses; retain each rim color.
- star-glasses: golden star frames, tilt and nod.
- flower / flower-blue: pink / blue blossom, twitch nose, sneeze into paw, recover.
- radio: listen to vintage radio, tap beat, tilt head.
- cocoa: raise mug, sip, lower mug.
- top-hat: raise hat, bow, replace hat.
- headband: sage headband, wipe forehead, sigh, smile.
- beret: sage beret, brush and palette, paint and inspect work.
- sleep: hold pillow, yawn, rest head, sleep.
- mirror: hold mirror, adjust orange, smile.

Radio and sleep received a second background-extraction pass to remove white halos without changing registration or poses.

Logo prompt: only the reference's smiling capy head in profile with an orange and leaf, pencil grain, transparent background, no text/body/circle.

Paper prompt: seamless warm ivory drawing-paper tile, pale ochre pencil grain and fibers, even illumination, no objects/text/vignette.

## Delivery

FFmpeg crops six equal cells from each generated sheet. Frame durations are 2, .25, .35, .6, .35, 1.2, 1 seconds (returning to the first frame), with a transparent palette and infinite loop. Still PNGs are decoded from the first GIF frame, for reduced motion and loading fallback. All 14 catalogue names match existing Shop item look values. Previous artwork remains available in `assets/kapi-actions/gifs`.

`speech.svg` is a code-native UI outline; its text remains accessible HTML. Background texture and decoration carry across the existing pages. No image contains interactive text.
