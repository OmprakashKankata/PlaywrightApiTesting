# Playwright API Testing

This project contains Playwright API tests and a UI smoke test for the Rahul Shetty Academy login flow.

## Run tests

```powershell
npm install
npm test
```

Run smoke tests:

```powershell
npm run test:smoke
```

Run the login UI test:

```powershell
npm run test:ui
```

For password login, copy `.env.example` to `.env`, enter your account email and password, then run `npm run test:ui`. The `.env` file is ignored by Git; do not commit or share it.
