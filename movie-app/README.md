# Movie App (React)

Search movies by title using the OMDb API.

## Features in the code

- Search box (Enter or button) that calls `https://www.omdbapi.com/`
- Results grid with poster, title and year; loading and error states
- Fetch logic in a custom hook: `src/hooks/useFetchMovies.js`
- Client-side routing with React Router: Home, Favorites (placeholder page, not built yet), About
- Styling with Tailwind CSS

## Run

```bash
npm install
# create .env with:  VITE_API_KEY=<your OMDb API key>
npm run dev
```

## Structure

```
src/
  main.jsx              entry
  App.jsx               routes
  components/Navbar.jsx navigation
  hooks/useFetchMovies.js
  pages/Home.jsx, Favorites.jsx, About.jsx
```
