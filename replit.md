# Overview

This is a full-stack chat application built with React/TypeScript frontend and Express backend, designed to provide an intelligent chat interface powered by Claude AI. The application enables multi-turn, context-aware engineering discussions with features for creating chat sessions, sending messages, and receiving AI-generated responses. It uses a modern tech stack with Vite for bundling, shadcn/ui for components, TanStack Query for state management, and Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development and bundling
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Component Structure**: Modular component architecture with separate chat components (sidebar, chat-area, message-bubble, chat-input, code-block)

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for chat sessions and messages
- **Data Layer**: Drizzle ORM for type-safe database operations
- **Storage Strategy**: Dual storage implementation with in-memory storage for development and PostgreSQL for production
- **AI Integration**: Anthropic's Claude API service for generating intelligent responses

## Database Schema
- **Users Table**: Basic user management with username and password
- **Chat Sessions Table**: Tracks individual chat conversations with titles and timestamps
- **Messages Table**: Stores conversation messages with role (user/assistant), content, and metadata
- **Relationships**: Foreign key constraints linking sessions to users and messages to sessions with cascade deletion

## Authentication and Authorization
- **Current Implementation**: Demo user system for development (DEMO_USER_ID)
- **Architecture Ready**: Schema includes user authentication fields for production deployment
- **Session Management**: Designed to support proper user sessions and authorization

## API Structure
- **GET /api/sessions**: Retrieve chat sessions for authenticated user
- **POST /api/sessions**: Create new chat session with title
- **GET /api/sessions/:sessionId/messages**: Fetch messages for specific session
- **POST /api/sessions/:sessionId/messages**: Send message and receive AI response
- **Error Handling**: Centralized error handling with proper HTTP status codes and JSON responses

## Development Environment
- **Hot Reload**: Vite middleware integration for development with HMR support
- **Build Process**: Separate build commands for frontend (Vite) and backend (esbuild)
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Development Tools**: ESLint, TypeScript compiler checks, and Replit integration

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Drizzle Kit**: Database migration and schema management tools
- **Connection**: Uses DATABASE_URL environment variable for database connectivity

## AI Services
- **Anthropic Claude**: Primary AI service using claude-sonnet-4-20250514 model
- **API Authentication**: Requires ANTHROPIC_API_KEY or CLAUDE_API_KEY environment variable
- **Service Integration**: Dedicated ClaudeService class for managing AI interactions

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Radix UI**: Headless UI components for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library with customizable design tokens

## Development and Build Tools
- **Vite**: Frontend build tool with React plugin and development server
- **esbuild**: Backend bundling for production deployment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **TypeScript**: Type checking and compilation for both frontend and backend

## Runtime and Deployment
- **Node.js**: Server runtime environment
- **Express**: Web framework for API endpoints and middleware
- **Replit**: Development environment with custom plugins and error handling
- **Environment Variables**: Configuration management for API keys and database URLs