# Hostinger VPS deployment with Coolify

This repository includes a production Dockerfile for Coolify. The runtime uses the Next.js standalone server, serves bundled fonts and images locally, runs as a non-root user, and listens on port 3000. It requires no database or application secrets.

## Create the application

Use the existing Hostinger VPS server already connected to Coolify. Create a **new application** for World Congress so Taskflow keeps its existing configuration.

1. In the target project and environment, select **New Resource** and a Git repository source. Reuse your existing GitHub App connection if available; for a private repository, use the GitHub App or a deploy key with repository access.
2. Select `https://github.com/DEVILAMED/World-Congress`, branch `main`.
3. Configure:

| Setting | Value |
| --- | --- |
| Build Pack / Build Strategy | Dockerfile |
| Base Directory | `/` |
| Dockerfile Location | `/Dockerfile` |
| Ports Exposes | `3000` |
| Domain | Your chosen HTTPS domain or subdomain |
| Static site | Off |

The Dockerfile supplies the build and start commands. Leave custom install/build/start overrides empty. Do not use `npm run dev` for deployment.

4. No persistent volume or database is needed. Runtime defaults for `NODE_ENV=production`, `PORT=3000`, `HOSTNAME=0.0.0.0` and disabled Next.js telemetry are set in the Dockerfile. If Coolify defines the same variables, use these values.
5. If configuring Coolify health checks, set HTTP method `GET`, path `/api/health`, port `3000`, expected status `200`, with a 30-second start period. The image also includes a Docker health check for the same endpoint.
6. Select **Deploy** and inspect the deployment and runtime logs. After the first successful deployment, enable automatic deployment on pushes to `main` if desired.

## Domain and HTTPS

Point the selected domain or subdomain's DNS A record to the Hostinger VPS public IPv4 address. Only add an AAAA record if the VPS and proxy are configured for IPv6. Set the same HTTPS hostname in Coolify so its proxy can route traffic and issue the certificate. The proxy uses public ports 80/443; each application can use internal port 3000 without conflicting with Taskflow. A host port mapping for 3000 is not needed.

## Verify

- The public homepage loads with styles, photographs and fonts.
- `https://YOUR-DOMAIN/api/health` returns `{"status":"ok"}`.
- Verify navigation, scientific tabs, gallery and the registration enquiry on a phone.
- The enquiry prepares an email; it does not store registrations or collect payment.

## Optional Docker check

On a computer with Docker installed:

```sh
docker build -t world-congress .
docker run --rm -p 3001:3000 world-congress
```

Visit `http://localhost:3001` and `/api/health`.

References: [Coolify Next.js](https://coolify.io/docs/applications/framework-examples/javascript/nextjs), [Coolify Dockerfile deployments](https://coolify.io/docs/applications/builds/dockerfile), [Next.js standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).
