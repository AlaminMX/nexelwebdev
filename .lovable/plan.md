## Muhammad's Investor-Facing Portfolio Website

### Design System

- **Base:** Near-black background (`#0a0a0a` / deep charcoal)
- **Typography:** Clean sans-serif (Inter or similar), precise spacing, no decorative elements
- **Accent:** Pure white — used for highlights, borders, hover states, and CTAs
- **Animations:** Subtle only — a faint animated grid or slow-moving dot pattern in the hero background, and smooth scroll-triggered fade-ins for sections
- **Layout:** Structured grid, generous whitespace, no illustrations or stock imagery

---

### Sections (in order)

**1. Hero Section**

- Full-viewport height
- Faint animated grid/tech pattern in the background (CSS-only, ultra-subtle)
- Name + Title in white on dark
- Headline: *"Building AI-Powered Digital Products for Scalable Markets"*
- Subheadline as described
- Two buttons: **View Projects** (white outlined) and **Contact** (white fill) — Contact button opens WhatsApp in a new tab

**2. Founder Statement**

- Full-width clean section with a subtle divider
- Title: *"Clear Systems. Real Problems. Scalable Solutions."*
- Four-step approach displayed as a clean horizontal or vertical list with minimal iconography (numbers only, no icons)
- Simple prose, no bullet overload

**3. Featured Projects (4 cards)**

- Grid layout: 2 columns on desktop, 1 on mobile
- Each card: dark card background with white border on hover
- Sections inside each card: Problem → Solution → System Design → Vision
- Clean tag-style labels for each section
- Projects: AgroTrust, PDFNest, Easestore, Pixlim

**4. Development Approach**

- Title: *"Product Development Framework"*
- Four numbered steps displayed in a clean horizontal stepper layout on desktop (vertical on mobile)
- Minimal, structured — no icons, just numbers and clean text blocks

**5. Technology Stack**

- Title: *"Execution Tools"*
- Six tools displayed in a clean pill/badge grid: ChatGPT, Claude, Manus AI, v0.dev, Firebase, Replit
- Brief framing copy: positioned as tools for speed, structure, and efficiency — not a skills section

**6. Long-Term Direction**

- Simple full-width section
- Title: *"Long-Term Focus"*
- Two short paragraphs as provided
- Clean horizontal rule separators above and below

**7. Contact / Footer**

- Headline: *"Open to Strategic Collaboration"*
- WhatsApp CTA button (opens WhatsApp redirect in new tab)
- Footer row: Muhammad's name, Nexel placeholder link, current year
- No social icons, no clutter

---

### Technical Notes

- Fully responsive (mobile-first)
- Smooth scroll navigation from hero buttons
- Scroll-triggered section animations (fade up, subtle)
- SEO meta tags included (title, description, Open Graph)
- Single-page layout (no routing needed)
- Fast, lightweight — no heavy dependencies
- Theme change toggle icon — to switch between the inverse colors of the site