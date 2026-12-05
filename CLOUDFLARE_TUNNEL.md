# 🌐 Cloudflare Quick Tunnel Guide — Scooty Bazaar

Expose your locally running **Scooty Bazaar** application to the internet securely via **Cloudflare Quick Tunnel (`trycloudflare.com`)**.

Anyone around the world can view, test, and interact with your responsive website on mobile phones, tablets, or desktop browsers using a free, automatically generated HTTPS public link.

---

## ⚡ Features & Architecture

- **No Domain Required**: Uses Cloudflare Quick Tunnels on `*.trycloudflare.com`.
- **No Cloudflare Account Needed**: Instant zero-configuration tunnel.
- **End-to-End HTTPS/SSL**: Secure traffic routing handled at Cloudflare's edge data centers.
- **Vite 6 Compatible**: Pre-configured with `server.allowedHosts: true` in `vite.config.js` to ensure zero host-blocking errors.
- **Clean Process Lifecycle**: Automatic cleanup of both Vite and `cloudflared` processes on exit — no zombie background processes.
- **Pre-installed Binary**: Includes the `cloudflared` package as a local development dependency (`node_modules/cloudflared`), so teammates don't have to manually configure system paths.

---

## 🚀 Quick Start Commands

The following npm scripts have been integrated into `package.json`:

### 1. Start App + Cloudflare Tunnel in One Command (Recommended)
Starts the Vite development server on `http://localhost:5173` and immediately connects the Cloudflare Tunnel:
```bash
npm run dev:tunnel
```
*(Or use the alias: `npm run dev:all`)*

When the tunnel establishes its connection, your terminal will display:
```text
╔══════════════════════════════════════════════════════════════════╗
║  SCOOTY BAZAAR — CLOUDFLARE PUBLIC TUNNEL IS LIVE                 ║
╠══════════════════════════════════════════════════════════════════╣
║  🌐 Public HTTPS URL: https://example-subdomain.trycloudflare.com
║  💻 Local Server:     http://localhost:5173                      
║  🔒 Security:         Cloudflare Edge End-to-End SSL (Free)        ║
║  📱 Accessibility:    Anyone with the Public URL can view the site ║
╠══════════════════════════════════════════════════════════════════╣
║  Tip: Share the Public URL with clients, colleagues, or mobile devices. ║
║  Press [Ctrl + C] anytime to stop the tunnel and local server.         ║
╚══════════════════════════════════════════════════════════════════╝
```

---

### 2. Start Tunnel for an Already Running Server
If you already started your dev server in another terminal (`npm run dev`), simply run:
```bash
npm run tunnel
```
The script will detect the existing server on port 5173 and establish the tunnel.

---

### 3. Tunnel a Production Preview Build
To test the optimized production build (`dist/`) over the public internet:
```bash
npm run build
npm run preview:tunnel
```
This runs `vite preview` on port 4173 and connects the tunnel to it.

---

### 4. Custom Port Configuration
To run the tunnel against a custom port:
```bash
# Via CLI parameter
node scripts/tunnel.js --port 3000

# Or via environment variable
PORT=3000 npm run tunnel
```

---

## 🛠️ Windows Installation of `cloudflared` (Standalone)

Your repository already includes `cloudflared` inside `node_modules` via npm. However, if you want to install `cloudflared` globally on Windows so you can use it anywhere:

### Option A: Windows Package Manager (`winget`)
Open PowerShell as Administrator and run:
```powershell
winget install --id Cloudflare.cloudflared
```

### Option B: Chocolatey (`choco`)
```powershell
choco install cloudflared
```

### Option C: Scoop
```powershell
scoop install cloudflared
```

### Option D: Direct Binary Download (GitHub)
1. Download the latest Windows 64-bit binary from Cloudflare's official repository:
   [https://github.com/cloudflare/cloudflared/releases/latest](https://github.com/cloudflare/cloudflared/releases/latest)
   *(Download `cloudflared-windows-amd64.exe`)*
2. Rename the file to `cloudflared.exe`.
3. Move `cloudflared.exe` into a folder included in your Windows system `PATH` (such as `C:\Windows\System32` or a dedicated `C:\Tools` directory).
4. Verify by opening a new PowerShell window and typing:
   ```powershell
   cloudflared --version
   ```

---

## 🛑 How to Stop the Tunnel

- Simply press **`Ctrl + C`** in the terminal where `npm run dev:tunnel` or `npm run tunnel` is running.
- The automation script will cleanly terminate both the Cloudflare tunnel process and the local Vite development server.

---

## 🔒 Security Best Practices

1. **Ephemeral URLs**: Quick Tunnel URLs (`*.trycloudflare.com`) are temporary and expire when you shut down the tunnel.
2. **Localhost Isolation**: The tunnel only forwards traffic to the specified port (`http://localhost:5173`). No file system files, administrative ports, or databases are exposed.
3. **No Secrets Exposed**: Never commit secrets or API keys into client-side code. This application is an interactive clientside catalog with mock data.

---

## ❓ Troubleshooting

### 1. `Blocked request: Host "xxxx.trycloudflare.com" is not allowed`
- **Cause**: Vite 6 includes host-checking protection by default.
- **Solution**: Already resolved in `vite.config.js` with:
  ```js
  server: {
    port: 5173,
    allowedHosts: true // Permits requests from *.trycloudflare.com
  }
  ```

### 2. Tunnel hangs on "Connecting to Cloudflare Edge"
- Check that your network/firewall allows outbound HTTPS connections to Cloudflare.
- Corporate proxies or VPNs may sometimes restrict outbound UDP/QUIC traffic; `cloudflared` will automatically fallback to standard HTTP/2 over TLS.

### 3. Port 5173 already in use
- If another Vite process is running, kill it or run with a custom port:
  ```bash
  node scripts/tunnel.js --dev --port 5174
  ```

---

*Scooty Bazaar — DevOps & Cloudflare Tunnel Integration*

