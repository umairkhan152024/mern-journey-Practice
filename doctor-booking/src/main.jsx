// ============================================
// FILE: src/main.jsx
// PURPOSE: App entry point. Wraps <App /> with the Redux
// <Provider> so every component can read favorites from store.js.
// It also provides a React Query client, which App.jsx needs
// for useQuery (fetching and caching data).
// ============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// One QueryClient for the whole app (holds the cache)
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <App />
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
);
