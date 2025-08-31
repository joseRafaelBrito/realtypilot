# Overview

PropFlow is a professional real estate automation platform designed to help real estate agencies streamline their lead management and client interaction processes. The application provides a comprehensive solution for capturing leads through an attractive landing page, automatically responding to inquiries, and managing prospects through an intuitive agent dashboard. Built with modern web technologies, it demonstrates real-world automation capabilities that solve common problems faced by real estate professionals.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React with TypeScript and follows a component-based architecture. The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized production builds. The UI is constructed with shadcn/ui components built on top of Radix UI primitives, ensuring accessibility and consistent design patterns. TailwindCSS handles styling with a custom design system featuring real estate-appropriate colors and typography.

## Backend Architecture
The server runs on Node.js with Express.js, implementing a RESTful API architecture. The application uses TypeScript throughout for type safety and better developer experience. The server handles authentication, lead management, property data, and email automation. Route handlers are organized by functionality with proper error handling and request validation using Zod schemas.

## Database Layer
Data persistence is managed through Drizzle ORM with PostgreSQL as the primary database. The schema includes tables for user management (required for Replit Auth), leads tracking, properties, and session storage. Database migrations are handled through Drizzle Kit, ensuring consistent schema management across environments.

## Authentication System
The application integrates Replit's OpenID Connect authentication system for secure user management. This includes session management using PostgreSQL-backed session storage with connect-pg-simple. The auth system supports agent login for dashboard access while keeping the lead capture form publicly accessible.

## Email Automation
Email functionality is implemented using SendGrid for both lead confirmation emails and agent notifications. The system sends styled HTML emails with professional templates when leads are captured. If SendGrid is not configured, the system gracefully degrades with console logging for development purposes.

## Lead Management System
The core business logic centers around lead capture and management. Leads flow from the public form through validation, database storage, automated email responses, and agent dashboard tracking. The system supports lead status updates (new, contacted, scheduled, closed) and provides search and filtering capabilities.

## Real-time Features
The application uses React Query for efficient data fetching, caching, and real-time updates. This ensures the agent dashboard reflects current lead statuses and metrics without manual refresh. Error boundaries and toast notifications provide user feedback for all operations.

## Responsive Design
The interface is fully responsive, optimized for both desktop and mobile experiences. The design follows real estate industry standards with professional imagery, clear calls-to-action, and intuitive navigation patterns.

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL-compatible serverless database platform
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL interactions

## Authentication
- **Replit Auth**: OpenID Connect authentication provider for user management
- **Passport.js**: Authentication middleware for Express applications

## Email Services  
- **SendGrid**: Email delivery service for automated lead responses and agent notifications

## UI Framework
- **Radix UI**: Headless UI components for accessibility and functionality
- **shadcn/ui**: Pre-built component library with consistent design patterns
- **TailwindCSS**: Utility-first CSS framework for styling

## Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **React Query**: Data fetching and state management library
- **Wouter**: Lightweight client-side routing

## Form Management
- **React Hook Form**: Form validation and state management
- **Zod**: Runtime type validation for form inputs and API requests

## Image Assets
- **Unsplash**: Professional real estate photography for property listings and hero sections
- **Font Awesome**: Icon library for UI elements