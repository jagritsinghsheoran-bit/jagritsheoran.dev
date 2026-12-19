# jagritsheoran.dev

My personal site, served by [cpp-https-server](https://github.com/jagritsinghsheoran-bit/cpp-https-server), an HTTPS server I wrote in C++.

Everything the server serves is in `site/`. There is no build step: plain HTML, one stylesheet and the résumé PDF.

## Run it locally

With the server built and a local certificate in its `certs/` folder:

```sh
cd cpp-https-server
./build-release/server --root ../jagritsheoran.dev/site --port 8443
```

Then open https://localhost:8443.

## On the server

```sh
git clone https://github.com/jagritsinghsheoran-bit/jagritsheoran.dev.git
./build-release/server --root /path/to/jagritsheoran.dev/site --port 443 \
  --cert /etc/letsencrypt/live/jagritsheoran.dev/fullchain.pem \
  --key /etc/letsencrypt/live/jagritsheoran.dev/privkey.pem
```

To update the live site, `git pull` in this folder. The server reads files from disk on every request, so it doesn't need a restart.

## Why it looks the way it does

The site is kept small on purpose. The server sends no caching headers and no compression, every new connection costs a TLS handshake, and it only knows the content types for html, css, js, json, txt and common images. So the site is two pages, one stylesheet (`style.css`) and one script (`site.js`). Pixel art is drawn by `site.js` as inline SVG from small text maps. The fonts (Pixelify Sans, Cormorant Garamond, JetBrains Mono) come from Google Fonts because this server has no MIME type for font files. The smooth-scroll library, Lenis, is served from the site itself (`lenis.min.js`).

## Credits

All MIT licensed; each is credited again where it is used in the code.

- Pressable buttons: [Voxybuns on Uiverse](https://uiverse.io/Voxybuns/lucky-fireant-71)
- Arrow button: [gharsh11032000 on Uiverse](https://uiverse.io/gharsh11032000/loud-chicken-53)
- Links grid: [Praashoo7 on Uiverse](https://uiverse.io/Praashoo7/smooth-crab-52)
- Light/dark switch: [RiccardoRapelli on Uiverse](https://uiverse.io/RiccardoRapelli/jolly-chicken-91)
- Starfield: [jaykdoe on Uiverse](https://uiverse.io/jaykdoe/tasty-dragon-12)
- Smooth scrolling: [Lenis](https://github.com/darkroomengineering/lenis) by darkroom.engineering
