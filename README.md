# Core

A modern frontend starter kit for authentication and user management, built with React. Provides a ready-to-use interface for user registration, authentication, and management. This APP is designed for developers who want to quickly set up a secure frontend without writing everything from scratch. Just clone, install, and add your own features!

## Features

- Responsive landing page and light/dark theme
- Account registration and email/password sign-in
- Optional Google sign-in
- Protected page for authenticated users
- API integration with the Core API

## Requirements

- Node.js 18 or later
- npm

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Configure the environment variables in `.env`:

   - `REACT_APP_API_URL`: Core API base URL, including `/api`.
   - `REACT_APP_GOOGLE_CLIENT_ID`: Google OAuth Web client ID, if using Google sign-in.
   - `REACT_APP_PREVIEW`: Set to `false` to disable preview mode.

   For local backend development, set `REACT_APP_API_URL` to your local API address, such as `http://localhost:5001/api`. 

4. Start the development server:

   ```bash
   npm start
   ```

   The frontend runs at [http://localhost:3000](http://localhost:3000).

## Build and tests

Create a production build:

```bash
npm run build
```

Run the test suite:

```bash
npm test
```
