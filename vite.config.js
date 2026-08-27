import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // LAN + Tailscale 인터페이스 모두에서 접속 허용
    host: true,
    port: 5173,
    // Tailscale MagicDNS 호스트명 접속 허용 (IP 접속은 기본 허용)
    allowedHosts: ['.tailf2e561.ts.net'],
  },
});
