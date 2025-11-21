# Shoh Universe - Portfolio Landing Page

## Overview

Shoh Universe is a professional portfolio landing page for Shohjahon, a full-stack developer and UI/UX designer. The application is a single-page website built with React and TypeScript, featuring a contact form with backend data persistence. The site showcases services, portfolio projects, and provides a way for potential clients to get in touch. Content is primarily in Uzbek language, targeting the local market.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing (single-page application with home and 404 pages)
- **React Query (TanStack Query)** for server state management and API interactions

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **New York** style variant for shadcn components
- Custom theme system supporting light/dark modes via ThemeProvider context
- Component aliases configured for clean imports (`@/components`, `@/lib`, etc.)

**Design Philosophy**
- Modern, clean aesthetic inspired by Stripe, Apple, and Vercel
- Mobile-first responsive design with careful attention to typography
- Smooth scroll navigation between sections
- Animated entrance effects and transitions
- Professional color scheme with gradient accents

**Page Structure**
- Single-page layout with scrollable sections:
  - Header (fixed navigation with theme toggle)
  - Hero (landing section with CTAs)
  - About (bio and highlights)
  - Services (4 service cards)
  - Portfolio (project showcase)
  - Contact (form for inquiries)
  - Footer (links and social media)

### Backend Architecture

**Server Framework**
- **Express.js** on Node.js with TypeScript
- Separate development (`index-dev.ts`) and production (`index-prod.ts`) entry points
- Development mode integrates Vite middleware for HMR
- Production mode serves pre-built static assets from `dist/public`

**API Design**
- RESTful endpoints under `/api` prefix
- JSON request/response format
- Validation using Zod schemas with human-readable error messages

**API Endpoints**
- `POST /api/contact` - Submit contact form messages
- `GET /api/contact` - Retrieve all contact messages (for future admin panel)

**Request/Response Flow**
1. Client form submission validated on frontend with React Hook Form + Zod
2. POST request sent to backend API
3. Backend validates again using same Zod schema
4. Data stored in memory (current implementation) or database
5. Success/error response returned to client
6. Toast notification shown to user

### Data Storage

**Current Implementation**
- **In-Memory Storage** (`MemStorage` class) using JavaScript Maps
- Stores users and contact messages
- Data lost on server restart (suitable for development)

**Database Schema (Defined, Not Yet Connected)**
- **Drizzle ORM** configured for PostgreSQL
- Schema defined in `shared/schema.ts`:
  - `users` table: id (UUID), username, password
  - `contact_messages` table: id (UUID), name, email, message, createdAt
- Drizzle Kit configured with migrations output to `./migrations`
- Connection expects `DATABASE_URL` environment variable

**Migration Path**
- Schema is production-ready and can be connected to PostgreSQL/Neon Database
- `db:push` script available to sync schema to database
- Storage layer (`IStorage` interface) abstracts implementation, allowing easy swap from MemStorage to database

### Form Validation & Data Flow

**Validation Strategy**
- Shared Zod schemas between frontend and backend (`shared/schema.ts`)
- `insertContactMessageSchema` defines validation rules:
  - Name: minimum 2 characters
  - Email: valid email format
  - Message: minimum 10 characters
- Custom error messages in Uzbek for user-friendly feedback

**Form Handling**
- React Hook Form for form state management
- Zodiac resolver integrates Zod validation
- Real-time validation feedback
- Success state management with auto-reset

### Development Workflow

**Development Mode**
- Vite dev server runs on client code
- Express server with Vite middleware for SSR during development
- Hot module replacement for instant updates
- TypeScript type checking with `tsc --noEmit`

**Production Build**
- `vite build` compiles frontend to `dist/public`
- `esbuild` bundles server code to `dist/index.js`
- Static file serving from Express
- Single deployment artifact

**Path Aliases**
- `@/*` resolves to `client/src/*`
- `@shared/*` resolves to `shared/*`
- `@assets/*` resolves to `attached_assets/*`

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - Neon Database PostgreSQL driver (configured but not actively used)
- **drizzle-orm** - Type-safe ORM for database operations
- **drizzle-zod** - Integration between Drizzle and Zod for schema validation
- **express** - Web server framework
- **react** / **react-dom** - UI library
- **vite** - Build tool and dev server

### UI Component Libraries
- **@radix-ui/** packages (20+ components) - Accessible, unstyled component primitives
- **shadcn/ui** - Pre-styled components built on Radix UI
- **lucide-react** - Icon library for consistent iconography
- **tailwindcss** - Utility-first CSS framework

### State & Form Management
- **@tanstack/react-query** - Server state management and caching
- **react-hook-form** - Performant form state management
- **@hookform/resolvers** - Validation resolver adapters for React Hook Form
- **zod** - TypeScript-first schema validation
- **zod-validation-error** - Human-readable Zod error messages

### Routing & Utilities
- **wouter** - Minimal routing library for React
- **date-fns** - Date manipulation and formatting
- **class-variance-authority** - Variant-based component styling
- **clsx** / **tailwind-merge** - Conditional className utilities

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development enhancements
- **typescript** - Type checking and compilation
- **tsx** - TypeScript execution for Node.js

### Session & Database (Configured)
- **connect-pg-simple** - PostgreSQL session store for Express (not actively used)
- PostgreSQL database connection ready but currently using in-memory storage