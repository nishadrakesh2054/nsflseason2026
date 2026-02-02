import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  const apiTarget =
    env.VITE_API_BASE_URL || "https://nepalschoolfootballleague.com";

  return defineConfig({
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      allowedHosts: [
        "www.nepalschoolfootballleague.com",
        "nepalschoolfootballleague.com",
        "api.nepalschoolfootballleague.com",
      ],
      proxy: {
        "/api": {
          target: apiTarget,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ""),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              console.log(
                `Proxying: ${req.method} ${req.url} → ${apiTarget}${req.url}`
              );
            });
            proxy.on("error", (err, req, res) => {
              console.error(`[Proxy Error] ${err.message}`);
            });
          },
        },
      },
    },
  });
};
