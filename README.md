
# Chat Application

A full-stack chat application built with React/TypeScript frontend and Express backend, powered by Claude AI.

## Features

- 🤖 AI-powered conversations using Claude
- 💬 Multi-turn, context-aware discussions
- 🎨 Modern UI with shadcn/ui components
- 🔒 Production-ready security features
- 📱 Responsive design
- ⚡ Real-time chat experience

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for development and bundling
- shadcn/ui components with Tailwind CSS
- TanStack React Query for state management
- Wouter for routing

**Backend:**
- Node.js with Express and TypeScript
- Drizzle ORM for database operations
- PostgreSQL for production storage
- Anthropic Claude API integration

## Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL (for production)

## Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
ANTHROPIC_API_KEY=your_anthropic_api_key
DATABASE_URL=your_database_url
SESSION_SECRET=your_session_secret_min_32_chars
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chat-application
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (see above)

4. Start development server:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type checking
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
├── client/           # Frontend React application
├── server/           # Backend Express application
├── shared/           # Shared types and schemas
├── .github/          # GitHub Actions workflows
└── docs/             # Additional documentation
```

## Deployment

This project is configured for deployment on Replit. See the deployment section in the Replit documentation for details.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes and add tests
4. Run the linting and formatting checks
5. Commit your changes: `git commit -m 'Add new feature'`
6. Push to the branch: `git push origin feature/new-feature`
7. Submit a pull request

## License

MIT License - see LICENSE file for details.
