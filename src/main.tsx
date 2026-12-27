import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = <App path={window.location.pathname} />;

// Production pages already contain their HTML (see scripts/prerender.mjs).
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
