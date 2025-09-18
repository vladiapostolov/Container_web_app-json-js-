# NginxDir (static site)

This project contains a simple static site in `src/`. The Dockerfile builds an image based on `nginx:stable-alpine` and serves the contents of `src/`.

Build the image:

```bash
docker build -t nginxdir:latest .
```

Run a container (maps port 8080 on the host to port 80 in the container):

```bash
docker run --rm -p 8080:80 nginxdir:latest
```

Then open `http://localhost:8080` in your browser.

Notes:
- The previous Dockerfile attempted to run `npm install` but `package.json` in the repository was empty and the site appears to be static client-side code. Using nginx avoids the need for `npm` during the build. 
- If you want a Node-based server instead, tell me and I will create a proper `package.json` and a minimal server script.

Keep src clean:
- The `src/` directory should contain only static site files (HTML and JSON). If you have client-side JS files for local dev, avoid committing them or add them to `.dockerignore` so the nginx image doesn't include them. This repo's `.dockerignore` excludes `src/*.js` by default.

Quick local dev (no Docker / no Node):
```bash
# python3 built-in server (serves src/ on port 8000)
python3 -m http.server 8000 --directory src
```