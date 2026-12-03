// ============================================
// FILE: src/store.js
// PURPOSE: Creates the Redux store and registers the
// favorites reducer under state.favorites.
// ============================================

import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./favoritesSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});
