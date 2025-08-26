import { defineConfig, loadEnv } from 'vite';
import mkcert from 'vite-plugin-mkcert';
import react from '@vitejs/plugin-react-swc';

declare const process: {
  cwd: () => string;
  env: Record<string, string | undefined>;
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const isHttps = env.VITE_USE_HTTPS === 'true';

  return {
    server: {
      port: 5173,
      https: isHttps,
      host: true,
    },
    plugins: [react(), mkcert()],
  };
});