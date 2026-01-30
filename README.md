# 🎙️ PodcastApp

PodcastApp is a modern, responsive podcast browsing application built with **React and Vite**, focused on clean UI, predictable layouts, and smooth performance across desktop and mobile.

The goal of this project was to closely match a provided design reference while keeping the codebase clean, scalable, and easy to reason about — without relying on UI frameworks.

---

## ✨ Features

### Home Page

- Four-column podcast grid on desktop
- Responsive layout that adapts smoothly for tablet and mobile
- Genre filtering and sorting controls
- Filters visible by default (no hidden state)
- Consistent card sizing with square cover images
- Fast navigation experience

### Podcast Detail Page

- Header bar matches the Home page exactly
- Large hero card with fixed-size cover image
- Clearly structured metadata:
  - Genres
  - Last updated date
  - Total seasons
  - Total episodes
- Current season selector with Season 1 shown by default
- Compact season card with a small thumbnail
- Clean, readable episode cards

---

## 🧱 Tech Stack

- React (functional components and hooks)
- Vite (development server and build tool)
- React Router
- Plain CSS (no frameworks)

---

## 📐 Layout Strategy

A single shared layout width is used across **all pages** to ensure visual consistency.

Both the Home page and the Detail page use the same centered container, which ensures:

- Headers align perfectly
- Cards line up visually
- No shifting or width mismatches when navigating

The top navigation bar is visually identical on both pages, reinforcing continuity and avoiding layout jumps.

---

## 🖼️ Image Handling & Sizing

Image sizing was one of the most critical parts of the layout:

- Home page podcast covers are square and never stretch
- Detail page hero image uses a fixed square ratio
- Season thumbnail images are intentionally small and never scale unexpectedly
- Episode cards use compact thumbnails that match the expected design

This prevents uncontrolled image growth and keeps the UI stable.

---

## ⚡ Performance Considerations

- Images are loaded lazily to reduce initial load time
- Podcast detail data is prefetched when hovering over cards
- Navigation between pages feels instant without unnecessary loading states

---

## 🧭 State & Navigation

- Filter and sort state is stored in the URL
- The Back button restores the Home page state exactly
- No global state library was required

---

## 📱 Responsive Design Targets

- **Desktop:** 1440px and above
- **Mobile:** Approximately 420px wide
- Layout changes only occur when necessary
- The detail page hero stacks only on small screens

---

## 🚫 What We Explicitly Avoided

- No UI frameworks (Tailwind, MUI, Bootstrap)
- No inline layout hacks for global styling
- No duplicated headers with different widths
- No uncontrolled image scaling

---

## 🚀 Getting Started

Install dependencies and start the development server:

- Install dependencies
- Run the development server
- Open the app in your browser

---

## ✅ Final Result

The final application delivers:

- Pixel-consistent layouts across pages
- A shared design language
- Predictable image behavior
- Strong separation of concerns
- A clean, maintainable codebase
