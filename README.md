# Swamy Pyla — Personal Developer Portfolio

Modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Updating Editable Placeholders

All personal links, project URLs, profile photo, resume PDF link, and optional contact form endpoint are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Profile Image**: Replace `public/images/profile-placeholder.svg` or update `personal.profileImage` in `src/data/portfolio.ts`.
- **Email & LinkedIn**: Update `socials.email` and `socials.linkedin` (and set `isPlaceholder: false`).
- **Project Links & Tech Stack**: Update `projects.items[0].githubRepo`, `projects.items[1].liveDemo`, `projects.items[1].githubRepo`, and `projects.items[1].technologies`.
- **Resume PDF**: Replace `public/resume/Swamy_Pyla_Resume.pdf` (or run `node scripts/generate-resume-pdf.mjs`) or update `resume.pdfUrl`.
- **Contact Form Backend**: Set `contact.formEndpoint` to a Formspree/Web3Forms/backend endpoint URL to enable live form submissions.
