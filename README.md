# Honest Sign Printing App

A web application for selecting, viewing, and printing product codes while keeping the processing flow explicit and easy to verify.

## Purpose

The project is a small full-stack prototype for a controlled print workflow: load available codes, select an item, prepare a printable document, and send it to the browser print flow.

## Main capabilities

- React interface for browsing and selecting codes
- Express server for application endpoints
- Local SQLite-backed storage for development data
- PDF processing helpers
- Printable result view
- Basic frontend tests

## Stack

- React 18
- JavaScript
- Node.js and Express
- SQLite
- Ant Design
- pdf processing utilities
- Create React App

## Structure

- `src/` - React application and UI components
- `public/` - static assets
- `server.js` - backend entry point
- `pdfProcessor.js` - PDF-related processing
- `database/` - local development storage, excluded from future commits
- `package.json` - scripts and dependencies

## Run locally

```powershell
npm install
npm start
```

Run the backend in a separate terminal when the API flow is needed:

```powershell
node server.js
```

## Test and build

```powershell
npm test
npm run build
```

## Status

Prototype suitable for local development and demonstration. Before production use, storage, access control, printing integration, and deployment configuration need to be formalized.

## Limitations and next steps

- No real business data or production documents belong in this repository.
- Database files, PDFs, exports, logs, and environment files must remain local.
- Add sanitized fixtures for automated tests.
- Add a documented API contract and a deployment-safe configuration.
