import { defineConfig } from 'vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

// WebXR requires a secure context (HTTPS) when accessed from a headset over the LAN.
export default defineConfig({
  plugins: [basicSsl()],
});
