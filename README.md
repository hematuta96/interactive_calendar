# Interactive Calendar Component

A highly interactive, responsive, and beautifully designed Calendar Component for a Frontend Engineering Challenge.

## Core Features
1. **Wall Calendar Aesthetic**: Features a prominent hero image on desktop (side-by-side) and top on mobile, establishing a premium visual hierarchy.
2. **Day Range Selector**: Click intuitive start and end dates to highlight a range smoothly using modern visual states.
3. **Integrated Notes Section**: A synced `localStorage` text area to jot down monthly memos. When toggling between months, notes automatically save and retrieve.
4. **Responsive Design**: Designed with modern flex/grid and pure CSS modules.
5. **Smooth Animations**: Uses `framer-motion` for buttery smooth spring transitions when flipping between months.

## Technology Stack
- **Framework**: Next.js 14+ (App Router)
- **Component**: React Functional Components with `use client`
- **Styling**: Standard CSS Modules & CSS Variables for a clean, zero-dependency aesthetic workflow
- **Date Utility**: `date-fns` for rigorous semantic date computations
- **Icons**: `lucide-react`
- **Animations**: `framer-motion`

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Submission Guidelines

- All required core aesthetics and features have been integrated into `src/components/Calendar`.
- A video presentation has been recorded demonstrating range selection, responsiveness, and notes syncing.
