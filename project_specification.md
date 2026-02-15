# Project Specification: new-hospitality

"new-hospitality" is a modern, high-performance web application built for searching, filtering, and comparing hotels. It leverages a robust stack of React, Vite, and Supabase to provide a seamless user experience.

## 🚀 Getting Started

To run the project locally, follow these steps:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The app will be available at [http://localhost:5173](http://localhost:5173).

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

## 🏗️ Project Architecture

The project follows a modular structure for scalability and maintainability:

- **`src/components/ui`**: Atomic UI components built with Radix UI and Tailwind CSS (e.g., Button, Card, Dialog).
- **`src/components/hotels`**: Feature-specific components for hotel listings, filters, and comparison charts.
- **`src/contexts`**: Global state management using the React Context API (e.g., `HotelContext`).
- **`src/lib`**: Service clients and utilities (e.g., Supabase client, Hotelbeds API logic).
- **`src/pages`**: Top-level views (Home, Search, Comparison, Login/Signup).
- **`src/hooks`**: Custom React hooks for shared logic.

## ⚛️ React.js Concepts Used

The application uses modern React (v19) features and best practices:

### 1. Functional Components
The entire codebase is built using functional components, ensuring better performance and readability.

### 2. React Hooks
- **`useState`**: Manages local data like search results, loading states, and form inputs.
- **`useEffect`**: Handles side effects such as fetching hotel data from APIs, listening for authentication changes via Supabase, and persisting data to `localStorage`.
- **`useContext`**: Used via `HotelContext` to share search results and selection state across multiple pages without "prop drilling".
- **`useCallback` & `useMemo`**: Optimizes performance by memoizing complex calculations and handler functions, preventing unnecessary re-renders.
- **`useRef`**: Used for managing direct DOM interactions, such as scroll positions in infinite loading grids.

### 3. State Management (Context API)
A custom `HotelProvider` wraps the application, providing a global store for:
- Current search queries and filters.
- List of hotels available for comparison.
- Pagination logic for infinite scrolling.

### 4. Routing
Leveraged `react-router-dom` for navigation:
- **Nested Routes**: Managed via `Outlet` for consistent layouts.
- **Protected Routes**: A `ProtectedLayout` component ensures certain pages are only accessible to authenticated users.

### 5. Conditional Rendering & List Processing
- Dynamic UI updates based on `loading` or `error` states.
- High-efficiency array processing (mapping, filtering) to render hundreds of hotel results.

## 🛠️ Technology Stack

- **Frontend**: React 19 + Vite (for ultra-fast development and builds).
- **Styling**: Tailwind CSS for utility-first responsive design.
- **UI Libraries**: Radix UI for accessible primitives and Lucide React for iconography.
- **Backend / Auth**: Supabase for user authentication and database management.
- **Data Visualization**: Recharts for interactive hotel comparison metrics.
