# CA Monk Blog

A production-quality blog application built with React, TypeScript, and Tailwind CSS.

## Features

- **Two-column desktop layout** – Blog list + article detail view
- **Advanced filtering** – Search, categories, and sorting
- **Bookmarking system** – Persistent with localStorage
- **Reading progress indicator** – Visual scroll progress
- **Complete CRUD** – Create, read, update, delete articles
- **Responsive design** – Works on all screen sizes
- **Smooth UX** – Loading states, animations, and transitions

## Tech Stack

- **React** 19 + TypeScript
- **Vite** (build tool)
- **Tailwind CSS** v4
- **shadcn/ui** (components)
- **TanStack Query** v5 (data fetching)
- **JSON Server** (mock API)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd camonk-blog

# Install dependencies
npm install
```

### Running the Application

You need to run **two services** in separate terminals:

**Terminal 1 – Backend (JSON Server)**
```bash
npm run server
```
The API will be available at `http://localhost:3001`

**Terminal 2 – Frontend (Vite)**
```bash
npm run dev
```
The app will open at `http://localhost:5173` (or next available port)

## Available Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run server   # Start JSON Server mock backend
```

## Project Structure

```
src/
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   ├── BlogList.tsx # Left sidebar
│   ├── BlogDetail.tsx # Right panel
│   └── ...
├── hooks/           # Custom hooks
│   ├── useBlog.ts
│   ├── useFilters.ts
│   ├── useBookmarks.ts
│   └── useReadingProgress.ts
├── types/           # TypeScript interfaces
├── lib/             # Utilities
└── App.tsx          # Root component
```

## Design Principles

- **Minimal borders** – Spacing and shadows create hierarchy
- **Premium typography** – Clear visual structure
- **Controlled images** – Fixed heights prevent layout shift
- **Smooth interactions** – Hover states and transitions
- **Professional UI** – Inspired by Stripe, Linear, Vercel

## Performance Features

- Debounced search (300ms)
- Efficient filtering
- localStorage caching
- Lazy loading with Suspense
- Optimized re-renders

## Submission Notes

This project was developed as a local-only application per assignment requirements. It is **not deployed** and should be run locally following the setup instructions above.

## Author

Submitted as part of the CA Monk interview assignment.
