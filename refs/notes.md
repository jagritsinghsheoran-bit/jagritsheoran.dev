# Reference notes

What to borrow from each site. Ideas only: no layouts, artwork, icons or code copied.
Screenshots are in `refs/shots/` (kept out of git; they are other people's work).

| Site | Borrow |
|---|---|
| jalovectadeas.cz | Pixel motion: every hover and reveal uses `steps(2)`–`steps(4)` timing, so things snap like sprites instead of gliding. Stepped pixel corners on the nav and buttons. A "right now" + "what I use" box. Pixel art as atmosphere, not decoration on every element. |
| Streamline Pixel icons | The icon grammar: one-colour icons on a 32×32 grid, 2px strokes, curves as stair steps, no anti-aliasing. I'll draw my own in that style (their set is licensed, so none of theirs are used). |
| siman.li | Calm reading flow: big serif, lots of air, one idea per screen. Small live details (local time and weather, "I've been Siman for 12,047 days", a blinking cursor after the title). Smooth page changes with the View Transitions API. Project list as rows that show a preview on hover. |
| askane.agency | A huge wordmark cropped by the bottom edge of the footer. Little else fits (agency sales page). |
| leandropuca.it | The smoothness: transforms and fades of 0.8–1.1 s on `cubic-bezier(0.16, 1, 0.3, 1)` (fast start, long soft landing), animating only transform/opacity/filter, smooth scrolling (Lenis). Dot-matrix name in the hero. |
| alan-khalili.com | Faint graph-paper grid behind everything, which fits a pixel grid. Small handwritten asides ("fueled by caffeine"). |
| sawad.framer.website | The last section, "Let's work together": a two-tone heading as big as the hero, with contact right under it, so the page ends on an invitation. Also the card that stays pinned on the left while the content scrolls. |
| allanmuturi.vercel.app | Friendly, personal: an illustration of the person at a desk, plain language. No CSS animation libraries found; the motion is simple. Borrow the warmth, not the visuals. |
| antonmanaev.name | The "tools inventory": a row of tool icons in slots. Mine becomes a game-style inventory grid: each tool I actually use is an item in a slot, with a short item description on hover/tap. |

## Constraints that shape all of this

- Served by my own server: GET only, no compression, no cache headers, new TLS handshake per connection, MIME types only for html/css/js/json/txt/png/jpg/gif/svg/ico. So: few files, pixel art as inline SVG (crisp, tiny, one MIME type the server knows), fonts from Google Fonts.
- No form POST, so a contact "form" can only compose an email (`mailto:`).
- Motion must make the page smoother, never jankier: transform/opacity only, `prefers-reduced-motion` respected, nothing that blocks scrolling.
