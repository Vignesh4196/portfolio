Vignesh Portfolio — Vite + React

This is a starter portfolio site built with Vite + React. It's a creative, responsive design that showcases about, projects, blog, and contact sections. It expects your resume PDF to be placed at `public/resume.pdf` and optional images at `public/hero-screenshot.png`, `public/project1.png`, etc.

Quick start (PowerShell):

```powershell
cd .\portfolio-site
npm install
npm run dev
```

What I added
- Components: `Header`, `Hero`, `About`, `Projects`, `Blog`, `Contact`, `Footer`
- Global styles: `src/styles.css` with a vibrant dual-accent color scheme, animations, and responsive layout.
- `index.html` and Vite config.

Next steps
- Replace placeholder images in `public/` and put your resume PDF as `public/resume.pdf`.
- Update contact details and project descriptions inside `src/components/Projects.jsx` and `src/components/Contact.jsx`.
- If you'd like, I can wire up a CMS or Git-based blog, add routing, or convert styles to Tailwind/SCSS.
 
What I changed since last update
- Added FormSubmit wiring for the contact form (posts to `vigneshms9962@gmail.com` and redirects to `public/thank-you.html`).
- Added small SVG placeholders in `public/` (`hero-screenshot.svg`, `placeholder-project.svg`) and social icons (`icon-github.svg`, `icon-linkedin.svg`).

Please upload your resume PDF into `public/resume.pdf` so the Resume and Download buttons work. If you prefer a different email for the contact form, replace the address in `src/components/Contact.jsx` form `action` attribute.
