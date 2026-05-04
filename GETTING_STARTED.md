# Getting Started - Ecchi (React AI Studio App)

This is a React-based AI application powered by Google Gemini API, built with Vite and Tailwind CSS.

## Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)
- **Gemini API Key** (get one from [Google AI Studio](https://aistudio.google.com/apikey))

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- React 19
- Vite (build tool)
- Tailwind CSS
- Google Gemini AI SDK
- Express (for backend APIs)
- Motion (animation library)

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Gemini API key:

```
GEMINI_API_KEY=your_gemini_api_key_here
APP_URL=http://localhost:3000
```

**Note:** The `GEMINI_API_KEY` is required for the app to function. Get one from [Google AI Studio](https://aistudio.google.com/apikey).

### 3. Run the Development Server

```bash
npm run dev
```

The app will start at **http://localhost:3000**

The dev server includes:
- Hot Module Reloading (HMR) for instant updates
- File watching for automatic rebuilds
- Local server running on all interfaces (`--host=0.0.0.0`)

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production (creates `dist` folder) |
| `npm run preview` | Preview the production build locally |
| `npm run clean` | Remove the dist folder |
| `npm run lint` | Run TypeScript type checking |

## Project Structure

```
.
├── src/              # React components and source code
├── stitch/           # Additional utilities or modules
├── index.html        # Entry HTML file
├── package.json      # Dependencies and scripts
├── vite.config.ts    # Vite configuration
├── tsconfig.json     # TypeScript configuration
├── tailwind.config.* # Tailwind CSS configuration
└── .env.example      # Example environment variables
```

## Technology Stack

- **Frontend:** React 19, Vite, TypeScript
- **Styling:** Tailwind CSS
- **AI:** Google Gemini API
- **Backend:** Express.js
- **Icons:** Lucide React
- **Animations:** Motion library
- **Build Tool:** Vite 6.2.3

## Troubleshooting

### Issue: "GEMINI_API_KEY not found"
**Solution:** Make sure you've created `.env.local` and added your Gemini API key.

### Issue: Port 3000 already in use
**Solution:** The dev server uses port 3000 by default. Either:
- Kill the process using port 3000
- Or modify `package.json` dev script to use a different port: `vite --port=3001`

### Issue: Dependencies installation fails
**Solution:** Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Issue: TypeScript errors on lint
**Solution:** Run type checking:
```bash
npm run lint
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Yes | Your Google Gemini API key |
| `APP_URL` | No | The URL where the app is hosted (used for self-referential links and OAuth callbacks) |

## Deployment

This app is designed to work with **AI Studio**. For local development, use `npm run dev`.

For production build:
```bash
npm run build
npm run preview
```

## Additional Resources

- [Google Gemini API Docs](https://ai.google.dev/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [AI Studio Documentation](https://ai.studio/)

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify your Gemini API key is valid
3. Check browser console for errors (F12)
4. Check terminal output for server errors
