# AxiometryAI Website

## Overview

AxiometryAI is a marketing website for an enterprise AI solutions company that offers services in Generative AI, Machine Learning, Custom Development, and industry-specific products (Axio Text-to-SQL, Ai-SDR, Axio Parser, Axio Insight). The site is built as a single-page application with multiple routes showcasing services, industry solutions, products, and company information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router alternative. The application supports routes for Home (`/`), Services (`/services`), Industry (`/industry`), Products (`/products`), About (`/about`), and a 404 page.

**Component Library**: Extensive use of Radix UI primitives wrapped in a custom shadcn/ui component system located in `client/src/components/ui/`. This provides accessible, unstyled components that are styled with Tailwind CSS.

**Styling**: Tailwind CSS with a custom design system based on the "New York" shadcn/ui style. Design guidelines reference giga.ai's aesthetic with large typography, clean layouts, and pill-shaped buttons. Custom CSS variables for theming are defined in `client/src/index.css`.

**Typography**: The design system uses multiple font families:
- **Display/Headings**: Giga Sans Display Trial 400 (48-96px for hero headlines)
- **Body**: Inter
- **Monospace**: Geist Mono
- **Alternative Display**: Emilio Light, Playfair Display

**Color Scheme**: Light mode design with:
- Primary blue: `#0000EE`
- Black text: `#000000`
- White background: `#FFFFFF`
- Subtle gray for sections: `#F8F8F8`

**State Management**: React Query (@tanstack/react-query) for server state management, though currently no active data fetching is implemented.

**Layout System**: Consistent layout structure using a shared `Layout` component that wraps all pages with `Header` and `Footer` components.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Server Structure**: Minimal backend setup with:
- Main server in `server/index.ts`
- Route registration placeholder in `server/routes.ts`
- Static file serving in `server/static.ts`
- In-memory storage interface in `server/storage.ts`

**Development Mode**: Uses Vite middleware mode for hot module replacement during development (`server/vite.ts`).

**Build Process**: Custom build script (`script/build.ts`) that:
1. Builds the client with Vite
2. Bundles the server with esbuild
3. Includes selective dependency bundling for optimized cold starts

**Session Management**: Infrastructure prepared for connect-pg-simple sessions (PostgreSQL-backed sessions), though not actively configured.

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL with schema defined in `shared/schema.ts`.

**Database Driver**: @neondatabase/serverless for connecting to PostgreSQL/Neon databases.

**Schema**: Basic user schema with id, username, and password fields. Schema is shared between client and server via the `shared/` directory.

**Storage Interface**: Abstracted storage layer (`IStorage` interface) with an in-memory implementation (`MemStorage`) that can be swapped for database-backed storage.

**Migrations**: Drizzle Kit configured for database migrations with output to `./migrations` directory.

### Authentication and Authorization

**Infrastructure Prepared**: Dependencies installed for Passport.js (passport, passport-local) and JWT (jsonwebtoken), but not actively implemented in the codebase.

**Session Store**: connect-pg-simple available for PostgreSQL session storage, with memorystore as an alternative.

### External Dependencies

**Cal.com Integration**: Embedded scheduling widget for "Book a Call" / "Talk to us" CTAs throughout the site. The Cal.com script is loaded in `client/index.html` and triggered via `window.Cal()` calls in components.

**UI Component Library**: Radix UI provides the foundation for all interactive components (dialogs, dropdowns, accordions, etc.).

**Form Handling**: React Hook Form (@hookform/resolvers) with Zod validation (drizzle-zod, zod-validation-error) prepared for form implementation.

**Email**: Nodemailer dependency available but not configured.

**Payment Processing**: Stripe SDK installed but not implemented.

**API Integrations Ready**:
- OpenAI API client
- Google Generative AI (@google/generative-ai)
- Axios for HTTP requests

**File Handling**: Multer for file uploads, XLSX for spreadsheet processing (installed but not actively used).

**Other Utilities**:
- date-fns for date manipulation
- nanoid and uuid for ID generation
- ws for WebSocket support
- express-rate-limit for API rate limiting

**Development Tools**:
- @replit/vite-plugin-cartographer for code mapping
- @replit/vite-plugin-dev-banner for development environment indicators
- @replit/vite-plugin-runtime-error-modal for improved error handling