# Doctor Booking (React)

React practice app that lists doctors and lets you mark favourites.

## Features in the code

- Fetches a user list from `https://jsonplaceholder.typicode.com/users` with **TanStack React Query** and shows it as doctor cards (with loading and error states)
- **Redux Toolkit** slice for favourites: add and remove, with a favourites counter
- Earlier lesson components kept for reference: `DoctorCard`, `DoctorList` (search by name), `AppointmentCounter` (`useState` counter)

## Data fetching

`main.jsx` wraps the app in a React Query `QueryClientProvider`, so `useQuery` in `App.jsx` can fetch and cache data.

## Run

```bash
npm install
npm run dev
```

## Structure

```
src/
  main.jsx            entry: Redux Provider
  App.jsx             data fetching + favourites UI
  store.js            Redux store
  favoritesSlice.js   favourites reducer and actions
  components/         lesson components
```
