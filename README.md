# Aman Kumar Yadav · Portfolio

**[Live website · amanyadav.co.in](https://amanyadav.co.in)**  ·  [Download source ZIP](https://github.com/amanyadav2311/aman-yadav-portfolio/archive/refs/heads/main.zip)

The website is public. The ZIP contains the latest files from `main` and requires access to this private repository.

My portfolio brings together web and design projects, campus leadership, photography and GitHub activity. I built it with Next.js, React, TypeScript and CSS Modules, with help from OpenAI Codex.

## Run locally

Use Node.js 22.18 or later with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit `profile.json` to update the bio, links, education and projects. The page layout starts in `app/page.tsx`. Section components and their styles live in `components/`, with shared styles in `styles/tokens.css`.

## Optional feeds

The API routes in `app/api/` read activity through server-side helpers in `lib/`. You can work on the interface without connecting personal accounts.

- Set `GITHUB_ACTIVITY_DISABLED=true` in `.env.local` to turn off GitHub activity.
- Photography uses `INSTAGRAM_ACCESS_TOKEN`. Leave it unset or set `INSTAGRAM_DISABLED=true` to disable the feed.
- Set `SPOTIFY_DISABLED=true` to disable music. The server reads `SPOTIFY_CLIENT_ID` and `SPOTIFY_REFRESH_TOKEN`, plus `SPOTIFY_CLIENT_SECRET` if required. Without these, it checks for a local owner connection in `.private/`. With no connection, the music route returns no track.

Keep all tokens and secrets in local environment settings or your hosting provider’s secret store. The repository excludes `.env.local` and `.private/`.

## Check a change

```sh
npm run typecheck
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the review checklist.
