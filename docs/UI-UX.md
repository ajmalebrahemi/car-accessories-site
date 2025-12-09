# UI / UX Design Notes

Branding:
- Primary colors: Red `#E20613`, Black `#000000`, White `#FFFFFF`.
- Accent: Dark gray `#333333` for text and borders.

Typography:
- Use a modern sans-serif (Inter, Poppins, or system stack). Example CSS:

```css
font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
```

Layout & Components:
- Hero: large full-width hero with call-to-action and product spotlight.
- Product Cards: image, title, short description, price, CTA button.
- Admin Dashboard: table layout with simple CRUD buttons and an upload modal.

Responsiveness:
- Use Bootstrap grid or CSS Grid. Breakpoints: mobile (<=576px), tablet (576-992px), desktop (>=992px).
- Product cards should collapse to 1 column on small screens, 2-3 on medium, 4+ on large.

Animations & Smooth Scrolling:
- Use AOS (Animate On Scroll) for scroll-triggered animations: fade-up, slide, zoom.
- Use CSS transitions for hover states and subtle transforms on product cards:

```css
.product-card { transition: transform .25s ease, box-shadow .25s ease; }
.product-card:hover { transform: translateY(-6px); box-shadow: 0 8px 24px rgba(0,0,0,.12); }
```

- For page routing transitions, use `@angular/animations` with `fade` or `slide` triggers.

Performance & Accessibility:
- Optimize images (use webp in production), set `alt` attributes.
- Provide keyboard-accessible controls and sufficient color contrast (red on white is OK; avoid red on black small text).
- Use `aria-*` attributes for modals and dynamic content.

Forms & Validation:
- Client-side validation in Angular forms; server-side validation in Laravel controllers.
- Provide helpful inline validation messages and error toast notifications.

Production considerations:
- Use CDN for static assets and S3 (or similar) for image storage.
- Serve API over HTTPS and configure CORS to allow only your frontend origin.
