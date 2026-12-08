import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { DemoComponent } from "./components/demo";
createRoot(document.getElementById("root")).render(<DemoComponent />);
