# SaaS Dashboard — React and TypeScript

A portfolio repository containing a React 18 dashboard, an AI chat interface, and a separate React + TypeScript starter.

> These are independent portfolio demonstrations, not employer or client source code.

## Projects

### 1. React dashboard (JavaScript)

Located in `src/`.

- React functional components and Hooks.
- Property listing and creation UI.
- Axios-based API communication.
- AI chat, document processing and ticket suggestion UI.
- Bootstrap-based responsive layout.

### 2. React + TypeScript dashboard

Located in `typescript-dashboard/`.

- Vite + React + TypeScript.
- Strict TypeScript configuration.
- Typed project model and status filtering.
- Responsive dashboard layout.

Run it:

```bash
cd typescript-dashboard
npm install
npm run dev
```

Build it:

```bash
npm run build
```

This is a starter UI with sample data; API integration, authentication, routing and automated tests remain future work.

## AI chatbot

The existing [Ask Gautam AI component](src/components/AIChat.jsx) demonstrates a React chat interface calling the companion ASP.NET Core AI endpoint. The dedicated standalone chatbot architecture is documented in [document-processor/Samples/AskGautamAI](https://github.com/Gautam-Vatsam/document-processor/tree/main/Samples/AskGautamAI).

## Related backend

[Multi-Tenant SaaS API](https://github.com/Gautam-Vatsam/multitenant-saas-api)

The frontend expects the API routes used by the components. Review the API controller contracts when changing either side.

## Security

- The demo tenant header is not authorization.
- Derive tenant membership from the authenticated identity on the backend.
- Never bundle model-provider keys into frontend code.
- Add authentication, request validation, rate limiting and error handling before production use.

## Maintainer

**Gautam Vatsam**

- Portfolio: https://gautamvatsam.netlify.app/
- GitHub: https://github.com/Gautam-Vatsam
