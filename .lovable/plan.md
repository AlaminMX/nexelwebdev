
## Changes to Make

### 1. WhatsApp Phone Number
- Line 480: Update `href="https://wa.me/2348000000000"` to `href="https://wa.me/2348091994767"` (Nigerian country code 234 + number without leading 0)

### 2. Hero Name / Title Hierarchy (lines 207–214)
Restructure the name/title block so:
- **"Muhammad"** appears large and prominent — upgrade from `text-xs` to `text-3xl sm:text-4xl font-bold text-foreground`
- **"Founder · Nexel"** appears below the name in a smaller muted style
- **"AI Systems Architect & Product Builder"** appears below that, also muted
- All three lines centered (already inside `text-center`, just ensure `text-center` is applied to the wrapper div)

### 3. Scroll Indicator Centering (line 254)
The scroll indicator currently uses `absolute bottom-8 left-1/2 -translate-x-1/2` which should already center it horizontally. However, I'll ensure `items-center` and `text-center` are set correctly on the flex container, and confirm the `w-px` line is centered beneath the text. This is correct already — but will double-check positioning and add `w-full text-center` to the span if needed to guarantee pixel-perfect centering.

### 4. Execution Tools — Update Tool List (line 147)
Replace the current `tools` array:
```
["ChatGPT", "Claude", "Manus AI", "v0.dev", "Firebase", "Replit"]
```
With the new list (replacing Firebase with Supabase, adding Lovable, Google AI Studio, GitHub, Gemini, and an "and more" entry):
```
["ChatGPT", "Claude", "Manus AI", "v0.dev", "Supabase", "Replit", "Lovable", "Google AI Studio", "GitHub", "Gemini", "and more"]
```
The "and more" item will render as a styled tag just like the others — styled slightly differently (e.g., italic or muted) to indicate it's not a specific tool name.

### Technical Notes
- The "and more" pill will be rendered with an `italic text-muted-foreground` variant to distinguish it visually from the actual tool names
- WhatsApp number conversion: `08091994767` → `2348091994767` (replace leading `0` with country code `234`)
- All other sections remain untouched
