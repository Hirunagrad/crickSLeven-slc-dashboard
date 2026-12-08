# crickSLeven SLC Dashboard

An admin dashboard for Sri Lanka Cricket school cricket: register schools, verify team managers and manage their matches.

Built with Next.js 12, React 18 and Material UI 5, with a dark navy and gold theme (Unbounded and Manrope fonts, self-hosted).

## Run it

```bash
npm install --legacy-peer-deps
npm run dev
```

The dashboard talks to a REST API at `http://localhost:5000/api/v1` (schools, team managers, matches, sign-in). That API isn't part of this repository, so lists and sign-in only work when it is running.
