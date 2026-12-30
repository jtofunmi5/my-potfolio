# Charles.dev — Developer Portfolio

Personal portfolio website for **Charles**, a Full-Stack Developer specializing in Next.js, PostgreSQL (Prisma/Neon), and the MERN stack, built with React, Vite, Tailwind CSS, and Framer Motion.

**Live Demo:** [https://my-potfolio-sand.vercel.app/](https://my-potfolio-sand.vercel.app/)

## Features

- **Personalized Welcome Gate** — Prompts visitors for their name to personalize the greeting across the navbar, hero, contact section, and footer.
- **Responsive Navigation** — Glassmorphic fixed navbar with smooth section scrolling and a mobile drawer menu.
- **Hero & Animations** — Full-screen hero section with split-and-assemble entrance transitions and bidirectional scroll-reveal animations powered by Framer Motion.
- **About & Tech Stack** — Overview of background ("From Caregiving to Coding"), technical skills (Next.js, React, PostgreSQL, Prisma, Neon, Clerk, Zod, MERN), and freelance availability.
- **Featured Projects** — Showcases live web applications and 3D avatar work:
  - [School Management System](https://school-management-dun-seven.vercel.app/) — Next.js, Tailwind CSS, Prisma, PostgreSQL, Neon, Clerk, Zod
  - [Full-Stack Appointment System](https://appointment-system-rtoh.vercel.app/) — React, Node.js, Express, MongoDB, Render
  - [Patient Dashboard](https://patient-dashboard-cyan-sigma.vercel.app/) — React, Tailwind CSS, REST API, Vercel
  - [Shine Luxury Interior Suite](https://main-furniture-5h9c.vercel.app/) — React, Tailwind CSS, Vercel
  - [3D Avatar Portfolio](https://drive.google.com/drive/folders/1K45MxacSl21awdSsT9pkqYNJxnaFA2Ko) — Blender, Unity, 3D Modeling
- **Services** — Highlights frontend, backend, and deployment offerings.
- **Contact Form** — Integrated with Formspree with inline validation and status/error feedback.
- **Lazy Loading & Feedback** — Code-split sections loaded with `React.lazy`, `Suspense`, and a top progress bar via `nprogress`.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 3
- **Animation:** Framer Motion
- **Icons & Progress Bar:** React Icons, NProgress
- **Linting:** ESLint 9

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Run ESLint:**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```text
├── public/                 # Static assets and favicon
├── src/
│   ├── components/
│   │   ├── Spinner/        # Loading skeleton & progress bar
│   │   ├── About.jsx
│   │   ├── Arrow.jsx       # Scroll-to-top button
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LandingPage.jsx
│   │   ├── Navbar.jsx
│   │   ├── Project.jsx
│   │   └── Services.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```
