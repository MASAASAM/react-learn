import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import type { IncomingMessage, ServerResponse } from 'http';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const LOOPBACK_IPS = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);
const LOCAL_HOST_PATTERN = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;

function isLoopbackIp(address: string | undefined): boolean {
  if (!address) return false;
  return LOOPBACK_IPS.has(address.trim());
}

function isLocalOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    return (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '[::1]' ||
      parsed.hostname === '::1'
    );
  } catch {
    return false;
  }
}

function isHostedPreviewEnv(env: Record<string, string>): boolean {
  if (process.env.DISABLE_HMR === 'true' || env.DISABLE_HMR === 'true') return true;
  if (process.env.K_SERVICE || env.K_SERVICE) return true;
  const appUrl = process.env.APP_URL || env.APP_URL;
  if (appUrl && appUrl !== 'MY_APP_URL') {
    return !isLocalOrigin(appUrl);
  }
  return false;
}

function createLocalOnlyGuardMiddleware() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const remoteIp = req.socket.remoteAddress;
    const hostHeader = req.headers.host ?? '';
    const originHeader = req.headers.origin;
    const forwardedFor = req.headers['x-forwarded-for'];

    const forwardedAllowed =
      !forwardedFor ||
      String(forwardedFor)
        .split(',')
        .every((ip) => isLoopbackIp(ip));

    const remoteAllowed = isLoopbackIp(remoteIp);
    const hostAllowed = LOCAL_HOST_PATTERN.test(hostHeader);
    const originAllowed = !originHeader || isLocalOrigin(originHeader);

    if (!remoteAllowed || !hostAllowed || !originAllowed || !forwardedAllowed) {
      res.statusCode = 403;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('403 Forbidden: Local access only.');
      return;
    }

    next();
  };
}

function localAccessOnlyPlugin(enabled: boolean): Plugin {
  return {
    name: 'local-access-only',
    configureServer(server) {
      if (!enabled) return;
      server.middlewares.use(createLocalOnlyGuardMiddleware());
    },
    configurePreviewServer(server) {
      if (!enabled) return;
      server.middlewares.use(createLocalOnlyGuardMiddleware());
    },
  };
}

function parsePort(raw: string | undefined, fallback = 3000): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw.trim(), 10);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    return fallback;
  }
  return parsed;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isHostedPreview = isHostedPreviewEnv(env);
  const allowExternal =
    isHostedPreview ||
    process.env.ALLOW_EXTERNAL_ACCESS === 'true' ||
    env.ALLOW_EXTERNAL_ACCESS === 'true';
  const enforceLocalOnly = !allowExternal;

  const port = isHostedPreview
    ? 3000
    : parsePort(process.env.PORT || env.PORT, 3000);

  const customHostsRaw = process.env.ALLOWED_HOSTS || env.ALLOWED_HOSTS || '';
  const customHosts = customHostsRaw
    .split(',')
    .map((h) => h.trim())
    .filter(Boolean);

  const allowedHosts: true | string[] = enforceLocalOnly
    ? ['localhost', '127.0.0.1']
    : customHosts.length > 0
      ? customHosts
      : true;

  return {
    plugins: [
      react(),
      tailwindcss(),
      localAccessOnlyPlugin(enforceLocalOnly),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: enforceLocalOnly ? '127.0.0.1' : '0.0.0.0',
      port,
      strictPort: true,
      allowedHosts,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: enforceLocalOnly ? '127.0.0.1' : '0.0.0.0',
      port,
      strictPort: true,
      allowedHosts,
    },
  };
});
