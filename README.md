# SaaS Dashboard — React

A React 18 frontend demonstration for a tenant-aware SaaS API. The dashboard includes a property view and UI entry points for AI chat, document processing, and ticket suggestions.

> This is an independent portfolio demonstration. It is not employer or client source code.

## Features

- React functional components and Hooks.
- Property listing and creation UI.
- Axios-based API communication.
- Tenant context header for local demonstration.
- AI chat interface.
- Document processing interface.
- AI ticket suggestion interface.
- Bootstrap-based responsive layout.

## Technology

- React 18
- JavaScript
- Axios
- Bootstrap 5
- Create React App
- ASP.NET Core API (companion project)

## Related project

Backend API: https://github.com/Gautam-Vatsam/multitenant-saas-api

The frontend expects the API to expose the routes used by the components. Review the API controller contracts if you change either side.

## Run locally

Prerequisites:

- Node.js and npm
- .NET 8 SDK for the companion API

Install frontend dependencies:

```bash
npm install
```

Start the backend API separately, then run:

```bash
npm start
```

The development server starts on the URL printed by Create React App (normally http://localhost:3000).

The package proxy currently targets `http://localhost:5001`. Update it to match the API's actual local HTTP address if needed.

## Configuration and tenant safety

The current sample uses a fixed demo tenant identifier in the UI. This is only for local demonstration. A real application must derive the active tenant from an authenticated session and enforce tenant membership on the backend. Never treat a browser-controlled tenant header as authorization.

Do not place API keys or other secrets in React environment variables that are bundled into the browser.

## Project structure

```text
src/
  components/
    AIChat.jsx
    DocumentProcessor.jsx
    AITicketSuggestion.jsx
  App.js
  App.css
  index.js
public/
  index.html
```

## Quality checklist

Before production use, add:

- Component and integration tests.
- Authentication and protected routes.
- A centralized API client and error handling.
- Loading, empty, and retry states for each feature.
- Accessible labels, keyboard navigation, and focus states.
- Environment-specific API configuration.
- A production build and deployment workflow.

## Maintainer

**Gautam Vatsam**

- Portfolio: https://gautamvatsam.netlify.app/
- GitHub: https://github.com/Gautam-Vatsam
