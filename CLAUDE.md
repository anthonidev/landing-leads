# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a NestJS-based lead management system for a real estate project (landing-leads). It captures leads from landing pages and provides email notifications and CSV export functionality. The application uses PostgreSQL with Prisma ORM and AWS SES for email services.

## Development Commands
```bash
# Install dependencies
pnpm install

# Development server with hot reload
pnpm run start:dev

# Build for production
pnpm run build

# Production server
pnpm run start:prod

# Linting and formatting
pnpm run lint        # ESLint with auto-fix
pnpm run format      # Prettier formatting

# Testing
pnpm run test        # Unit tests
pnpm run test:watch  # Watch mode
pnpm run test:cov    # With coverage
pnpm run test:e2e    # End-to-end tests

# Database operations
npx prisma migrate dev    # Apply migrations in development
npx prisma generate       # Generate Prisma client
npx prisma studio         # Database GUI
```

## Architecture
- **NestJS Framework**: Modular architecture with dependency injection
- **Database**: PostgreSQL with Prisma ORM (client output: `generated/prisma`)
- **Lead Module**: Core business logic for lead management with CRUD operations and CSV export
- **Email Module**: AWS SES integration for notifications using nodemailer
- **Configuration**: Joi validation for environment variables in `src/config/envs.ts`

## Key Components
- **Lead Entity**: Stores contact information (name, email, phone, message) with project enum (APOLO, OLIVAR, BICENTENARIO, HUERTAS)
- **Lead Controller**: REST endpoints including CSV export with date filtering at `/lead/export/csv`
- **Prisma Service**: Database connection and transaction management
- **Email Service**: SES-powered email notifications

## Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `AWS_SES_SMTP_USERNAME` & `AWS_SES_SMTP_PASSWORD`: AWS SES credentials
- `EMAIL_FROM`: Sender email address
- `PORT`: Server port (defaults to 3000)
- `NODE_ENV`: Environment mode

## Code Standards
- ESLint + Prettier with TypeScript strict mode
- Single quotes, semicolons, 2-space indentation
- Global validation pipes enabled for DTOs
- CORS enabled for cross-origin requests