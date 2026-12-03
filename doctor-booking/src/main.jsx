// ============================================
// FILE: src/main.jsx
// PURPOSE: App entry point. Wraps <App /> with the Redux
// <Provider> so every component can read favorites from store.js.
// Note: App.jsx uses React Query (useQuery), which also needs a
// <QueryClientProvider> here; it is not added yet.
// ============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
