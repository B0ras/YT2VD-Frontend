# YT2VD Frontend

The YT2VD web application lets users sign in with Keycloak, upload video files
or download videos from YouTube, and browse, play, and delete their videos.
The frontend is built with React, TypeScript, and React Router.

## Requirements

- Node.js 24 (the version used by the Dockerfile)
- A running YT2VD backend
- A Keycloak realm and public client configured for this application

## Local development

Install dependencies and create a local environment file:

```sh
npm ci
cp .env.example .env
```

Set the values in `.env` for your local backend and Keycloak instance:

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend base URL, such as `http://localhost:8000` |
| `VITE_KEYCLOAK_URL` | Keycloak base URL, such as `http://localhost:8080` |
| `VITE_KEYCLOAK_REALM` | Keycloak realm name |
| `VITE_KEYCLOAK_CLIENT_ID` | Keycloak browser client ID |

Start the development server:

```sh
npm run dev
```

The app is available at `http://localhost:5173`.

## Build and checks

```sh
npm run build
npm run typecheck
```

## Docker

The Vite variables are embedded in the frontend bundle during the Docker build.
Pass the Keycloak and API settings as build arguments; setting them only as
container runtime environment variables does not change an existing bundle.

```sh
docker build \
  --build-arg VITE_API_URL=/api \
  --build-arg VITE_KEYCLOAK_URL=https://keycloak.example.com \
  --build-arg VITE_KEYCLOAK_REALM=DEV \
  --build-arg VITE_KEYCLOAK_CLIENT_ID=frontend \
  -t yt2vd-frontend:latest .
```

The image runs the production React Router server on port `3000`. To update a
production deployment that pulls a registry image, build and push the image
with the tag used by that deployment, then pull and recreate the frontend
service there.
