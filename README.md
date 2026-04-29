# Dokploy Demo App

A minimal React + Vite frontend used to verify that a [Dokploy](https://dokploy.com) instance can build Docker images and serve web traffic correctly.

## Running with Docker

```bash
# Build the image
docker build -t demo-app .

# Run the container
docker run -p 8080:80 demo-app
```

Open [http://localhost:8080](http://localhost:8080) in your browser.  
You should see the **"Deployment successful"** status page.

## Local development

```bash
npm install
npm run dev
```

## How it works

| Stage | Tool | Description |
|-------|------|-------------|
| Build | Node 20 + Vite | Compiles the React app to static assets in `/dist` |
| Serve | nginx (Alpine) | Serves the static assets on port 80 |

The Dockerfile uses a **multi-stage build** to keep the final image small — only nginx and the compiled assets are included.
