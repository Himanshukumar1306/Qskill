# Coding Ninjas Clone - Ed-Tech Platform

A fully responsive, pixel-perfect clone of the Coding Ninjas website built with React, Vite, Tailwind CSS, Framer Motion, and React Router.

## 🚀 Live Demo
**Production URL:** [https://qskill-plum.vercel.app](https://qskill-plum.vercel.app)

---

## ✨ Features

- **Dark Mode Support**: Global state-managed dark mode toggle with local storage persistence.
- **Dynamic Course Catalog**: Search, filter, and sort courses in real time.
- **Course Comparison**: Side-by-side modal comparison comparing up to 3 courses.
- **Interactive Map**: Live embedded Google Map pointing directly to the Coding Ninjas Corporate Headquarters in Gurugram.
- **User Authentication Simulation**: Mock login/registration system with success/error toast notifications.
- **Fully Responsive UI**: Optimised layouts for desktop, tablet, and mobile screens.
- **Hikers Directory & Success Stories**: Profile listings of alumni and their salary hikes.
- **Newsletter Subscription**: Client-side validated email subscription forms.

---

## 🛠️ Tech Stack

- **Frontend Library**: React.js
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Animations**: Framer Motion
- **Icons**: React Icons (Fa, Fi, etc.)

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── BackToTop.jsx        # Floating back-to-top button
│   ├── CompareDrawer.jsx    # Sticky comparison widget and modal
│   ├── CourseCard.jsx       # Reusable course widget
│   ├── Footer.jsx           # Organized footer with newsletter validation
│   ├── Navbar.jsx           # Responsive header with search suggestions
│   ├── ScrollProgress.jsx   # Top-of-page reading progress indicator
│   ├── ScrollToTop.jsx      # Navigation scroll manager
│   ├── SkeletonLoader.jsx   # Visual card-loading skeleton
│   └── Toast.jsx            # Toast alert system
├── context/
│   └── AppContext.jsx       # Context API (Theme, Wishlist, Compare, Auth, Toasts)
├── pages/
│   ├── About.jsx            # About page (Values, Timeline)
│   ├── Blog.jsx             # Blog post directory
│   ├── Contact.jsx          # Contact form and Headquarters Map
│   ├── CourseDetails.jsx    # Curriculum tabs and details
│   ├── Courses.jsx          # Interactive course listing
│   ├── Home.jsx             # Interactive landing page
│   ├── Login.jsx            # Sign-in panel
│   ├── Signup.jsx           # Registration panel
│   └── SuccessStories.jsx   # Student alumni results
├── services/
│   └── mockData.js          # Unified local data store
├── App.css                  # Component-specific styles
├── App.jsx                  # Lazy loaded route architecture
├── index.css                # Tailwind imports & custom variables
└── main.jsx                 # Application entry point
```

---

## ⚙️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally (Vite Dev Server)
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Deployment to Vercel

The project is configured for Vercel with routing rewrites defined in `vercel.json` to support clean React Router URLs.

To deploy locally using the Vercel CLI:
```bash
npx vercel --prod
```
