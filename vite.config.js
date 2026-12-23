import { defineConfig } from "vite";
import deployment from "./vercel.json";

const headers = Object.fromEntries(
  deployment.headers[0].headers.map(({ key, value }) => [key, value]),
);
const local = { host: "127.0.0.1", cors: false };

export default defineConfig({
  // Navigation uses fragments. Unknown paths should return 404.
  appType: "mpa",
  server: { ...local, fs: { strict: true } },
  preview: local,
  plugins: [{
    name: "preview-response-headers",
    configurePreviewServer(server) {
      // Include error responses as well as static files.
      server.middlewares.use((_request, response, next) => {
        for (const [name, value] of Object.entries(headers)) {
          response.setHeader(name, value);
        }
        next();
      });
    },
  }],
});
