# Overview

A full-stack Smart Grocery System built with React, Express, and PostgreSQL. This is a comprehensive point-of-sale (POS) application designed for grocery stores, featuring inventory management, billing/sales processing, user management, reporting, and role-based access control. The system supports multiple user types (admin, manager, cashier) with different permission levels and provides real-time inventory tracking, sales analytics, and automated low-stock alerts.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for type safety and modern development practices
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management, caching, and data synchronization
- **React Hook Form** with Zod validation for robust form handling and validation
- **shadcn/ui** component library built on Radix UI primitives for consistent, accessible UI components
- **Tailwind CSS** for utility-first styling with custom design tokens and dark mode support
- **Chart.js** with React wrapper for data visualization and reporting dashboards

## Backend Architecture
- **Express.js** server with TypeScript for type-safe API development
- **RESTful API design** with proper HTTP status codes and error handling
- **In-memory storage implementation** with interface-based design for easy database migration
- **Role-based authentication** with mock JWT tokens for user session management
- **Middleware-based request/response logging** for debugging and monitoring
- **Structured error handling** with consistent error response format

## Data Management
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- **Zod schemas** for runtime data validation and type inference
- **Database schema** designed for grocery store operations with proper relationships
- **Migration support** through Drizzle Kit for database version control
- **Neon Database** integration for serverless PostgreSQL hosting

## Key Database Entities
- **Users**: Authentication and role management (admin/manager/cashier)
- **Products**: Inventory items with SKU, pricing, stock levels, and expiry tracking
- **Sales**: Transaction records with customer info, payment methods, and totals
- **Sale Items**: Line items linking products to sales with quantities and prices

## Authentication & Authorization
- **Role-based access control** with three user levels and permission hierarchies
- **Route protection** based on user roles and authentication status
- **Mock authentication system** with predefined credentials for demonstration
- **Session management** using localStorage for token persistence

## State Management Strategy
- **Server state**: Managed by TanStack Query with automatic caching and invalidation
- **Client state**: React Context for cart management and user authentication
- **Form state**: React Hook Form for complex form handling with validation
- **UI state**: Component-level useState for local interface state

## Development & Build Process
- **ESBuild** for fast production builds of the server bundle
- **Vite** for optimized client-side bundling with code splitting
- **TypeScript compilation** with strict mode for enhanced code quality
- **Development mode** with Vite middleware integration for seamless full-stack development

# External Dependencies

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-orm**: Type-safe ORM with PostgreSQL support
- **drizzle-kit**: Database migration and schema management tools

## UI & Styling
- **@radix-ui/react-***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Utility for creating type-safe component variants
- **lucide-react**: Modern icon library with consistent design

## Forms & Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Integration layer for external validation libraries
- **zod**: TypeScript-first schema validation library

## Data Visualization
- **chart.js**: Flexible charting library for sales and inventory analytics
- **react-chartjs-2**: React wrapper for Chart.js integration

## Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Replit-specific development tools
- **tsx**: TypeScript execution environment for development server

## Routing & State
- **wouter**: Minimalist routing library for React applications
- **@tanstack/react-query**: Powerful data synchronization and server state management

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions (configured but using mock auth)

## Build & Bundling
- **vite**: Next-generation frontend build tool with instant HMR
- **esbuild**: Extremely fast JavaScript bundler for server-side code