OUR LITTLE UNIVERSE
===================

A static anniversary website for Raphiphat × Wiratchaphum.
Built with HTML, CSS and vanilla JavaScript.

HOW TO OPEN
-----------
1. Extract the ZIP file.
2. Open the Our-Little-Universe folder.
3. Double-click index.html (or open the folder in VS Code).
4. No build tools or installation are required.

HOW TO ADD YOUR PHOTOS
----------------------
Put your own JPG/PNG photos in:
  assets/photos/

Use these filenames:
  photo1.jpg
  photo2.jpg
  photo3.jpg
  photo4.jpg

You can also edit the captions in index.html (data-caption and the text).

HOW TO ADD YOUR SONG
-------------------
1. Put an audio file (for example, our-song.mp3) in assets/music/.
2. Open script.js.
3. Find CONFIG.music and set:
     file: "our-song.mp3"
4. Edit the title, artist and note as you like.

HOW TO PERSONALIZE
------------------
Open script.js and edit the CONFIG section near the top:
- startDate: relationship start date (currently Dec 14, 2025, Thailand time)
- anniversaryDate: anniversary date
- names: your names
- music: song title, artist and filename
- memories: timeline popup messages

The letter text is in index.html in the A Letter For You section.
Future plans and section captions can also be edited directly in index.html.

PROJECT FILES
-------------
index.html  Main website structure
style.css   Colors, layout, responsive design and animations
script.js   Stars, live counter, gallery, music player and interactions
assets/     Your photos, music and cover art

NOTES
-----
- The relationship counter starts at 2025-12-14 00:00 Thailand time.
- On Dec 14, 2026 it reaches 365 days.
- Music playback requires you to add your own audio file.
- The page uses Google Fonts when internet access is available; fallback fonts are included.
