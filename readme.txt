================================================================================
Adhwaith K P — Software & AI Engineer Portfolio
================================================================================

Live Site : https://adhwaith.vercel.app
GitHub    : https://github.com/adhu1010/React-Portfolio
LinkedIn  : https://www.linkedin.com/in/adhwaithprasannan
Email     : adhwaithkp8@gmail.com
Location  : Thrissur, Kerala, India

--------------------------------------------------------------------------------
OVERVIEW
--------------------------------------------------------------------------------
Personal portfolio built with Next.js (App Router), React 19, TypeScript,
Tailwind CSS, and Motion. Designed around a dark obsidian canvas with cyan and
indigo accents to highlight backend systems, applied AI/ML, cloud data
engineering, and full-stack web projects.

--------------------------------------------------------------------------------
SECTIONS
--------------------------------------------------------------------------------
- Hero       : Positioning as Software & AI Engineer (Backend Systems & Applied
               AI), availability badge, focus tags, Resume & Projects CTAs.
- About      : 3:4 portrait, background summary, highlights, and B.Tech AI & ML
               education details (MACE, KTU — CGPA 7.87/10.0).
- Skills     : Categorized marquees covering AI/ML & Data Engineering,
               Languages/Backend/Databases, and Cloud/Systems/Frontend.
- Experience :
               * AI / NPN Analyst Intern — Cognizant (Mar 2026 – Jun 2026)
                 Infopark, Kochi | Python, AWS, PySpark, SQL, ETL, Cloud
                 Fundamentals, Linux, pytest, Git.
               * Software Development Intern — iDynamics Software Pvt. Ltd.
                 (May 2025 – Jun 2025) | Technopark, Thiruvananthapuram |
                 OOP, Clean Architecture, Agile/Scrum, Git, C#, .NET.
- Projects   : Filterable showcase (All / AI & NLP / Full-Stack & React):
               1. PyCodeLab — Interactive Python Platform
                  Repo : https://github.com/adhu1010/custom-code
                  Demo : https://codeapp.adhwaith.me
               2. Agentic RAG for Medical QA
                  Repo : https://github.com/adhu1010/-MEDICAL-QA-for-RAG
                  Demo : https://medical-rag-qa.vercel.app
               3. MEDIBERT — ClinicalBERT QA
                  Repo : https://github.com/adhu1010/MEDIBERT
               4. Retail Billing System
                  Repo : https://github.com/adhu1010/RETAIL-BILLING-SYSTEM
                  Demo : https://retail-billing-system-gamma.vercel.app
- Resume     : Embedded PDF viewer with fullscreen, open-in-new-tab, and
               download controls (/resume -> public/docs/Adhwaith_K_P_Resume.pdf).
- Contact    : Validated contact form backed by /api/send (Nodemailer), direct
               contact links, and social profiles.

--------------------------------------------------------------------------------
TECH STACK
--------------------------------------------------------------------------------
- Framework   : Next.js 16 (Turbopack), React 19, TypeScript
- Styling     : Tailwind CSS, CSS custom properties (obsidian/cyan/indigo theme)
- Animation   : Motion (motion/react)
- Shaders     : @paper-design/shaders-react (MeshGradient background)
- Email       : Nodemailer + React Email
- Analytics   : @vercel/analytics

--------------------------------------------------------------------------------
LOCAL DEVELOPMENT
--------------------------------------------------------------------------------
1. Install dependencies:
   npm install

2. Run the development server:
   npm run dev

3. Type-check:
   npx tsc --noEmit

4. Build for production:
   npm run build

5. Start the production server:
   npm start

--------------------------------------------------------------------------------
ENVIRONMENT VARIABLES (Optional — for Contact Form Email API)
--------------------------------------------------------------------------------
Configure SMTP credentials in .env.local as required by src/app/api/send/route.ts
if testing email delivery locally.

--------------------------------------------------------------------------------
DIRECTORY STRUCTURE
--------------------------------------------------------------------------------
public/
  docs/Adhwaith_K_P_Resume.pdf   Resume PDF served at /resume
  images/logo.png                Cyan-to-indigo monogram logo
  images/me.png                  Portrait image
  manifest.json                  Web app manifest
  site.webmanifest               Favicon manifest
  llms.txt                       Structured portfolio summary

src/
  app/                           App Router pages, layout, API route, globals.css
  components/common/             Navbar, Footer, Background, PreLoader
  components/sections/           Hero, About, Skills, Experience, Projects, Contact
  components/Cards/              Reusable cards for projects, experience, skills, form
  components/ui/                 Base UI primitives (Button, Badge, Card)
  constant/                      self.ts, projects.ts, experience.ts, skillsData.tsx,
                                 keywords.ts, resumeKeywords.ts
  lib/                           Structured data and utility helpers
