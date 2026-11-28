# saas-dashboard

React frontend for the **MultiTenantSaaS.Api**. A tenant-scoped dashboard that lists and creates properties, sending `X-Client-ID` on every request to mirror the multi-tenant header pattern used in production CRM systems.

## What it demonstrates
- **React 18** functional components with hooks (`useState`, `useEffect`)
- **Axios** with custom headers (`X-Client-ID`) for tenant scoping
- **Bootstrap 5** UI
- Consumes the ASP.NET Core 8 API at `/api/properties`, `/api/ai/*`, `/api/documents/process`
- **AI components**: AI chat (`AIChat.jsx`), AI document processing (`DocumentProcessor.jsx`), AI ticket triage (`AITicketSuggestion.jsx`)
- Local development proxy to the .NET API (`"proxy": "http://localhost:5001"`)

## Tech stack
- React, JavaScript
- Axios, Bootstrap 5
- Create React App
- Azure OpenAI (via backend API)

## Run locally
```bash
cd saas-dashboard
npm install
npm start
```
Then run the .NET API and visit http://localhost:3000.

## Project structure
```
saas-dashboard/
  src/
    App.js            # Main app with tab navigation
    index.js          # Entry point
    App.css           # Styles
    components/
      AIChat.jsx               # Azure OpenAI chat assistant
      DocumentProcessor.jsx    # AI document upload & extraction
      AITicketSuggestion.jsx   # AI ticket triage suggestions
  public/
    index.html        # HTML shell
  package.json
```

## How this maps to my experience
Frontend work I've done with React and React Native for vendor portals, contract management dashboards, and inspection workflows — consuming ASP.NET Core APIs with role-based access and tenant-scoped data. The AI components mirror the generative AI integration on my resume (Azure OpenAI, RAG pipelines, document processing automation).
