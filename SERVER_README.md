# Local Gemini Proxy Server (for AI calls)

This project originally attempted to import Google GenAI directly in the frontend which exposes API keys and breaks the build.
I've added a simple server proxy at `server/index.mjs` which receives POST requests at `/api/gemini/generate`
and forwards them to the Google Generative AI SDK using a server-side API key.

## Steps to run
1. From project root, run dev frontend and start server:
   ```bash
   npm run dev
   ```
2. Open a new terminal, go to `server` folder, install server deps and start it:
   ```bash
   cd server
   export GEMINI_API_KEY="your_key_here"   # on Windows PowerShell: $env:GEMINI_API_KEY = "your_key_here"
   npm start
   ```
3. The frontend now calls `/api/gemini/generate`. If your frontend dev server runs on port 3000 and server on 4000,
   you might need to set up a proxy in Vite or use absolute URL `http://localhost:4000/api/gemini/generate` in the fetch call.

## Notes
- Replace the placeholder dependency version for `@google/genai` with the correct version used in your project.
- This proxy minimizes the risk of exposing API keys in the browser.
