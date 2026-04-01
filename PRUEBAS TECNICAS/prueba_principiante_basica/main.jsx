import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./src/Components/APP/App.jsx";

const root = createRoot(document.getElementById("app"));

root.render(<App></App>);
