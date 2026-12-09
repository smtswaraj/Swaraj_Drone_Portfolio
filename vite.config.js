import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({ 
    plugins: [react()],
    base: "/Swaraj_Drone_Portfolio/",
    server: {
    open: true,
    port: 3001,
  },
 });