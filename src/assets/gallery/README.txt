PUT GALLERY PHOTOS IN THIS FOLDER
=================================

Any .jpg, .jpeg, .png, .webp or .avif file here appears on the Gallery page
automatically. The website makes small, fast versions of each photo on its own,
so you can drop in photos straight from a phone camera.

Name each file in lowercase words joined by hyphens that say what it shows
(Google reads the file name), for example:
    tm-copper-wire-enamelled-wire-drum.webp

Then add its caption and alt text in src/data/gallery.ts -> photoInfo.
That list also sets the order. A photo not in the list still shows, at the
end, with its file name as the caption.

Once there are 6 or more photos here, the drawings are hidden automatically.
(Change the number in src/data/gallery.ts -> minPhotos.)
