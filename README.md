# Bitpart website

The public website for [Bitpart](https://bitp.art): the landing page, About, FAQ and the Terms of
Use and Privacy policy. It's a static [Next.js](https://nextjs.org) export served by nginx. The
dashboard (sign-up, login, bots, settings) lives in
[bitpart-dashboard](https://github.com/throneless-tech/bitpart-dashboard).

## Local development

```sh
npm ci
npm run dev
```

The site runs on http://localhost:3000. The Login and Get started links point at the dashboard:
on `localhost` that's http://localhost:3000 (run the dashboard on another port, or set
`window.BITPART_CONFIG` in `public/config.js`), elsewhere it's `dashboard.<this host>`.

`npm run build` writes the static site to `out/`. `npm run lint` checks the code.

## Deployment

Build and run the container:

```sh
docker build -t bitpart-website .
docker run -p 8080:8080 -e DASHBOARD_URL=https://dashboard.bitp.art bitpart-website
```

| Variable        | Required | Description                                                    |
| --------------- | -------- | -------------------------------------------------------------- |
| `DASHBOARD_URL` | yes      | The dashboard's public URL, e.g. `https://dashboard.bitp.art`. |

At start-up the container writes `/config.js` with the dashboard URL, which the Login and
Get started links use. Without it, the site falls back to `dashboard.<site host>`.

The dashboard used to be served from the same host, so nginx redirects its old paths (`/login`,
`/signup`, `/my-bots/…`, `/settings`, `/create/…`, `/manage`, `/verify-email`,
`/reset-password`, `/forgot-password`, `/api/auth/…`) to `DASHBOARD_URL`, keeping the path and
query string. Links in emails sent before the split keep working.

The container listens on port 8080 and runs as the `nginx` user.

## Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org). Pushes to `develop`
build a test image; merges to `main` bump the version with commitizen, create a GitHub release and
push `ghcr.io/throneless-tech/bitpart-website`.

## License

[GNU Affero General Public License v3.0](LICENSE.md)
