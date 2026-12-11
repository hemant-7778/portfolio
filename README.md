# Hemant Milind Patil Portfolio

A production-ready React 18 portfolio built with Vite, Tailwind CSS, Framer Motion, and React Three Fiber.

## Setup

```bash
npm install
npm run dev
```

Create a production build and preview it:

```bash
npm run build
npm run preview
```

## Edit content

All portfolio text is stored in `src/data/*.js`:

- `personalData.js`: name, headline, tagline, location, contact and social links
- `skillsData.js`: skill groups
- `experienceData.js`: experience timeline
- `projectsData.js`: projects and links
- `educationData.js`: education timeline
- `certificationsData.js`: certifications and achievements

## Assets

Place the profile photo at `public/profile.jpg`.

Place the downloadable resume at `public/Hemant_Milind_Patil_Resume.pdf`.

RoomMatch Live currently uses an empty live URL in `src/data/projectsData.js`. Add the deployed URL when available.

## Contact

The contact section links directly to the email address, phone number, GitHub, and LinkedIn profiles in `src/data/personalData.js`. There is no contact form or email-service configuration.

## Swap the 3D scene

The hero's scene is in `src/components/HeroScene.jsx`. It is lazy-loaded by `src/sections/Hero.jsx`. Replace `OrbitalScene` or update the camera, geometry and lights there.

## Vercel deployment

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Vercel will detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy.

## Optional upgrades

- Blog section
- Testimonials
- GitHub activity or contribution widget
