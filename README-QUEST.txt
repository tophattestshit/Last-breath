THV on Meta Quest - how to get an APK

I could not build the APK for you: the cloud workspace I work in has no Android SDK and cannot download one.
This folder is the game packaged as an installable web app (PWA), which is what the free tools below turn into an APK.

EASIEST (no APK needed)
1. Put the Quest Browser on the game's page (the Claude link works, or the hosted copy below).
2. Press the "Enter VR" button. The game runs in WebXR.

MAKE A REAL APK (about 10 minutes)
1. Upload this whole folder to any free HTTPS host (Netlify Drop at app.netlify.com/drop, GitHub Pages, Cloudflare Pages).
   index.html must open at the site's address, with manifest.webmanifest, sw.js and the icons next to it.
2. Go to pwabuilder.com, paste your site's address, press Start.
3. Choose "Package for stores" -> Meta Quest, fill in the name (THV) and package id (for example com.yourname.thv), download.
4. Unzip the download and install the .apk on the headset (Meta Quest Developer Hub, or "adb install thv.apk" with Developer Mode on).
   It then shows under Unknown Sources in the Quest library.

If you would rather have a native build, Unity/Godot would be a rewrite: this game is a single three.js page.
