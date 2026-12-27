import { defineConfig } from "vite";
export default defineConfig({ base: "./", build: { chunkSizeWarningLimit: 900 } }); // works in a subfolder such as ashwin.top/devil-hears
