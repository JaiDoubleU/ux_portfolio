# Jason Shannon — UX Portfolio

https://jasonshannon.design

## Local Development

```bash
npm install
npm start
```

Opens at http://localhost:3000.

## Build

```bash
npm run build
```

Output goes to the `build/` directory.

## Deploy

```bash
firebase deploy
```

Deploys the `build/` directory to Firebase Hosting (site: `website-ad1df`). Requires the Firebase CLI and project access.

CI/CD via GitHub Actions deploys automatically on merge to `main`.

## Tech

- React 18, React Router v5, Reactstrap / Bootstrap 5
- All portfolio content lives in `src/shared.js`
- Hosted on Firebase Hosting
