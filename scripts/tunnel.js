#!/usr/bin/env node
import { spawn } from 'node:child_process';
import http from 'node:http';
import { Tunnel, bin } from 'cloudflared';

// Parse command line arguments and environment variables
const args = process.argv.slice(2);
const isDevMode = args.includes('--dev') || process.env.TUNNEL_DEV === 'true';
const isPreviewMode = args.includes('--preview') || process.env.TUNNEL_PREVIEW === 'true';

let targetPort = 5173;
const portArgIndex = args.indexOf('--port');
if (portArgIndex !== -1 && args[portArgIndex + 1]) {
  targetPort = parseInt(args[portArgIndex + 1], 10);
} else if (process.env.PORT) {
  targetPort = parseInt(process.env.PORT, 10);
} else if (isPreviewMode) {
  targetPort = 4173;
}

const localUrl = `http://localhost:${targetPort}`;
let devProcess = null;
let tunnelInstance = null;
let isShuttingDown = false;

// ASCII box formatting helper
function printBanner(publicUrl, local) {
  const line = '═'.repeat(66);
  console.log('\n' + `\x1b[38;2;255;107;0m╔${line}╗\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[1m\x1b[97mSCOOTY BAZAAR — CLOUDFLARE PUBLIC TUNNEL IS LIVE\x1b[0m                 \x1b[38;2;255;107;0m║\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m╠${line}╣\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[1m\x1b[32m🌐 Public HTTPS URL:\x1b[0m \x1b[1m\x1b[36m\x1b[4m${publicUrl}\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[1m\x1b[33m💻 Local Server:\x1b[0m     \x1b[37m${local}\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[1m\x1b[35m🔒 Security:\x1b[0m         Cloudflare Edge End-to-End SSL (Free)        \x1b[38;2;255;107;0m║\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[1m\x1b[34m📱 Accessibility:\x1b[0m    Anyone with the Public URL can view the site \x1b[38;2;255;107;0m║\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m╠${line}╣\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[90mTip: Share the Public URL with clients, colleagues, or mobile devices.\x1b[0m \x1b[38;2;255;107;0m║\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m║\x1b[0m  \x1b[90mPress [Ctrl + C] anytime to stop the tunnel and local server.\x1b[0m         \x1b[38;2;255;107;0m║\x1b[0m`);
  console.log(`\x1b[38;2;255;107;0m╚${line}╝\x1b[0m\n`);
}

// Clean shutdown handler
function cleanShutdown() {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log('\n\x1b[33m[Tunnel]\x1b[0m Shutting down Cloudflare tunnel and local server...');

  if (tunnelInstance) {
    try {
      tunnelInstance.stop();
    } catch (e) {
      // Ignore cleanup error
    }
  }

  if (devProcess && devProcess.pid) {
    try {
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', String(devProcess.pid), '/f', '/t'], { stdio: 'ignore' });
      } else {
        devProcess.kill('SIGINT');
      }
    } catch (e) {
      // Ignore cleanup error
    }
  }

  setTimeout(() => {
    console.log('\x1b[32m[Tunnel]\x1b[0m All processes stopped cleanly. Goodbye!\n');
    process.exit(0);
  }, 500);
}

process.on('SIGINT', cleanShutdown);
process.on('SIGTERM', cleanShutdown);
process.on('exit', cleanShutdown);

// Check if a local HTTP server is listening on target port
function checkLocalServer(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}`, () => {
      resolve(true);
    });
    req.on('error', () => {
      resolve(false);
    });
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

// Wait until local server responds
async function waitForLocalServer(port, maxAttempts = 30) {
  for (let i = 1; i <= maxAttempts; i++) {
    const isReady = await checkLocalServer(port);
    if (isReady) return true;
    await new Promise((r) => setTimeout(r, 600));
  }
  return false;
}

// Start dev server process if requested
function startDevServer() {
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const subCommand = isPreviewMode ? 'preview' : 'dev';

  console.log(`\x1b[36m[Local]\x1b[0m Starting local Vite ${subCommand} server on port ${targetPort}...`);
  const command = `${npmCmd} run ${subCommand}`;
  devProcess = spawn(command, {
    shell: true,
    stdio: 'inherit',
    env: { ...process.env, PORT: String(targetPort) }
  });

  devProcess.on('error', (err) => {
    console.error(`\x1b[31m[Local Error]\x1b[0m Failed to start Vite server: ${err.message}`);
  });

  devProcess.on('exit', (code) => {
    if (!isShuttingDown) {
      console.log(`\x1b[33m[Local]\x1b[0m Vite server exited with code ${code}. Stopping tunnel...`);
      cleanShutdown();
    }
  });
}

// Start Cloudflare Quick Tunnel
async function startTunnel() {
  console.log(`\x1b[34m[Cloudflare]\x1b[0m Initializing Cloudflare Quick Tunnel for ${localUrl}...`);

  if (!isDevMode && !isPreviewMode) {
    const isUp = await checkLocalServer(targetPort);
    if (!isUp) {
      console.log(`\x1b[33m[Notice]\x1b[0m No server currently responding at ${localUrl}.`);
      console.log(`\x1b[33m[Notice]\x1b[0m Waiting for your server to start...`);
      console.log(`\x1b[90m(Tip: Run "npm run dev:tunnel" to launch both Vite and the Tunnel together!)\x1b[0m\n`);
      const ready = await waitForLocalServer(targetPort, 20);
      if (ready) {
        console.log(`\x1b[32m[Local]\x1b[0m Detected active server on ${localUrl}! Connecting tunnel...`);
      }
    }
  } else {
    // Wait for dev server to boot up
    await waitForLocalServer(targetPort, 20);
  }

  try {
    tunnelInstance = Tunnel.quick(localUrl);

    let urlCaptured = false;

    tunnelInstance.on('url', (publicUrl) => {
      if (!urlCaptured) {
        urlCaptured = true;
        printBanner(publicUrl, localUrl);
      }
    });

    tunnelInstance.on('connected', (conn) => {
      if (process.env.DEBUG_TUNNEL) {
        console.log(`\x1b[90m[Cloudflare Edge] Connected to data center (${conn.location})\x1b[0m`);
      }
    });

    tunnelInstance.on('error', (err) => {
      console.error(`\x1b[31m[Cloudflare Tunnel Error]\x1b[0m ${err.message}`);
    });

    tunnelInstance.on('exit', (code) => {
      if (!isShuttingDown) {
        console.log(`\x1b[33m[Cloudflare]\x1b[0m Tunnel process disconnected (code ${code}).`);
        cleanShutdown();
      }
    });

  } catch (error) {
    console.error(`\x1b[31m[Error]\x1b[0m Failed to spawn cloudflared tunnel: ${error.message}`);
    console.log('\n\x1b[33m[Troubleshooting]\x1b[0m');
    console.log('1. Ensure you have network connectivity to reach Cloudflare.');
    console.log('2. If cloudflared binary is missing, run: npx cloudflared --version to re-download.');
    console.log('3. Refer to CLOUDFLARE_TUNNEL.md for full manual setup instructions.\n');
    cleanShutdown();
  }
}

// Main execution flow
async function main() {
  if (isDevMode || isPreviewMode) {
    startDevServer();
  }
  await startTunnel();
}

main().catch((err) => {
  console.error('\x1b[31m[Fatal Error]\x1b[0m', err);
  cleanShutdown();
});
