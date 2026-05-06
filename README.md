# Crossworks — Immersive Technology Web App

A modern, responsive marketing website for **Crossworks**, a company specializing in immersive technology experiences — including interactive museums, brand activations, experiential marketing, and innovation centers.

---

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/<your repo>
cd Crossworks/Frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |

---

## 📁 Project Structure

```
assgn/
├── .gitignore
├── README.md
│
└── Frontend/
    ├── index.html                        # App entry point
    ├── vite.config.js                    # Vite configuration
    ├── tailwind.config.js                # Tailwind theme & custom tokens
    ├── package.json
    │
    └── src/
        ├── main.jsx                      # React root, router setup
        ├── App.jsx                       # Route definitions
        │
        ├── styles/
        │   └── globals.css               # Global styles, font imports, CSS vars
        │
        ├── public/                       # Static image assets
        │   ├── logo.png
        │   ├── bg01.jpg – bg04.jpg       # Hero background images
        │   ├── 1.jpg – 10.jpg            # Portfolio/gallery images
        │   └── *.jpg                     # Named lifestyle/event images
        │
        ├── data/
        │   └── expertiseData.js          # Content data for all expertise pages
        │
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── ProductsPage.jsx
        │   ├── RentalsPage.jsx
        │   ├── ServicesPage.jsx
        │   ├── AboutPage.jsx
        │   ├── ContactPage.jsx
        │   ├── ExpertisePage.jsx         # Dynamic page driven by slug + expertiseData
        │   └── resourcesPages/
        │       ├── BlogPage.jsx
        │       ├── CareersPage.jsx
        │       ├── ExhibitionCalendarPage.jsx
        │       └── PortfolioPage.jsx
        │
        └── components/
            ├── layout/
            │   ├── Navbar.jsx            # Fixed top nav with dropdown + mobile menu
            │   └── Footer.jsx
            │
            └── sections/
                ├── home/
                │   ├── HeroSection.jsx
                │   ├── ProductsSection.jsx
                │   ├── ExpertiseSection.jsx
                │ 
                ├── about/
                │   ├── AboutHeroSection.jsx
                │   ├── AboutMissionSection.jsx
                │   ├── AboutJourneySection.jsx
                │ 
                ├── contact/
                │   ├── ContactHeroSection.jsx
                │   └── ContactFormSection.jsx
                ├── products/
                │   ├── ProductsHeroSection.jsx
                │   ├── ProductsGridSection.jsx
                │   └── ProductsCTASection.jsx
                ├── rentals/
                │   ├── RentalsHeroSection.jsx
                │   └── RentalsCTASection.jsx
                └── services/
                    ├── ServicesHeroSection.jsx
                    ├── ServicesExpertiseSection.jsx
```

---
## ⚙️ Tech Stack
 - React
 - Vite
 - Tailwind CSS
 - React Router
 - Lucide Icons
---
## 🎨 Design System

Custom Tailwind tokens defined in `tailwind.config.js`:
---

## 🧩 Key Components

### `Navbar.jsx`
- Fixed top navigation with scroll-based background blur
- Dropdown menu for Resources links
- Click-outside detection to close dropdown
- Responsive mobile hamburger menu

### `ExpertisePage.jsx`
- Dynamic page using `useParams()` to read `:slug`
- Fixed secondary subnav bar for switching between expertise areas
- Full-screen hero with background image per expertise
- Content cards grid pulled from `expertiseData.js`

---

## 📦 Dependencies

### Production

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.3.1 | UI framework |
| `react-dom` | ^18.3.1 | DOM rendering |
| `react-router-dom` | ^7.14.0 | Client-side routing |
| `lucide-react` | ^0.383.0 | Icon library |

### Development

| Package | Version | Purpose |
|---|---|---|
| `vite` | ^5.4.2 | Build tool & dev server |
| `@vitejs/plugin-react` | ^4.3.1 | React Fast Refresh |
| `tailwindcss` | ^4.0.0 | Utility-first CSS |
| `@tailwindcss/vite` | ^4.0.0 | Tailwind Vite integration |

---

## ✨ Features
- Responsive UI
- Portfolio & Blog pages
- Search & filter (Rentals, Blog)
- Careers & Events pages
- Reusable components
----
