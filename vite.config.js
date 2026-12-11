import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        courses: resolve(__dirname, "courses.html"),
        paths: resolve(__dirname, "paths.html"),
        course: resolve(__dirname, "course.html"),
        myLearning: resolve(__dirname, "my-learning.html")
      }
    }
  }
});
