# MIR PODOKONNIKOV - Artificial Stone Windowsills Company Website

## Overview

This is a full-stack web application for "ООО МИР ПОДОКОННИКОВ" (MIR PODOKONNIKOV LLC), a Russian company specializing in artificial stone windowsills and countertops. The application showcases the company's products, services, and provides a contact form for customer inquiries. It features a modern React frontend with a Express.js backend, styled with Tailwind CSS and shadcn/ui components.

## System Architecture

The application follows a modern full-stack architecture with clear separation between client and server code:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Design**: RESTful endpoints with JSON responses

## Key Components

### Frontend Components
1. **Layout System**: Header, Footer, and Layout components for consistent page structure
2. **Section Components**: Modular sections (Hero, Benefits, Products, Gallery, Contact, etc.)
3. **UI Components**: Reusable shadcn/ui components (buttons, forms, dialogs, galleries, tables)
4. **Gallery System**: Custom gallery component with modal image viewing
5. **Contact Form**: React Hook Form with Zod validation
6. **Authentication System**: Complete auth flow with login/register forms
7. **Admin Panel**: Protected admin dashboard for managing customer submissions

### Backend Components
1. **API Routes**: Express routes for gallery images, contact form submissions, and authentication
2. **Storage Layer**: PostgreSQL database with Drizzle ORM
3. **Authentication**: Passport.js with local strategy and session management
4. **Static File Serving**: Multiple photo directories served as static assets
5. **Request Logging**: Custom middleware for API request logging

### Database Schema
- **Users Table**: User management with authentication (id, username, hashed password)
- **Contact Submissions**: Customer inquiry form submissions with timestamp, contact details, and questions
- **Session Store**: PostgreSQL-based session storage for authentication
- **Schema Validation**: Zod schemas for type-safe data validation

## Data Flow

1. **Image Gallery**: Server reads images from filesystem directories and serves metadata via API
2. **Contact Forms**: Client-side validation with Zod, form submission to Express API, data stored in database
3. **Static Assets**: Multiple photo directories served directly by Express static middleware
4. **Client-Server Communication**: TanStack Query handles API calls with automatic caching and error handling

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React, React DOM, React Hook Form, TanStack Query
- **Backend**: Express.js, Drizzle ORM, Neon Database
- **Build Tools**: Vite, TypeScript, ESBuild

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library

### Development Tools
- **Replit Integration**: Vite plugins for Replit development environment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Deployment Strategy

### Development Environment
- **Development Server**: Vite dev server for frontend with HMR
- **Backend Development**: tsx for TypeScript execution with hot reload
- **Environment Variables**: DATABASE_URL required for PostgreSQL connection

### Production Build
- **Frontend Build**: Vite builds optimized static assets to `dist/public`
- **Backend Build**: ESBuild bundles server code to `dist/index.js`
- **Static Assets**: Photo directories served alongside built application
- **Database**: Drizzle migrations for schema deployment

### Replit-Specific Features
- **Cartographer Plugin**: Development environment integration
- **Runtime Error Overlay**: Enhanced error reporting during development
- **Static Banner**: Development mode banner for external access

## Changelog

```
Changelog:
- June 30, 2025. Initial setup
- July 1, 2025. Migrated to Replit environment, added PostgreSQL database, implemented authentication system with admin panel at /admin (login: mir72 / password: AdminRootPassO), integrated Yandex Metrika analytics
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```