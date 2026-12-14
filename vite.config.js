import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true
      }
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        courses: resolve(__dirname, "courses.html"),
        paths: resolve(__dirname, "paths.html"),
        course: resolve(__dirname, "course.html"),
        myLearning: resolve(__dirname, "my-learning.html"),
        aiStudio: resolve(__dirname, "ai-studio.html")
      }
    }
  }
});
