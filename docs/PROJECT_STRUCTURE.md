# Project Structure Guide

This document provides a comprehensive overview of the project structure, file organization, and component hierarchy for the Alma Frontend Assessment application.

## Root Directory Structure

```
chauncey-assessment/
├── app/                    # Next.js App Router directory
├── docs/                   # Project documentation
├── public/                 # Static assets
├── node_modules/           # Dependencies (auto-generated)
├── .next/                  # Next.js build output (auto-generated)
├── package.json            # Project dependencies and scripts
├── package-lock.json       # Dependency lock file
├── next.config.ts          # Next.js configuration
├── middleware.ts           # Next.js middleware for route protection
├── tsconfig.json           # TypeScript configuration
├── eslint.config.mjs       # ESLint configuration
├── postcss.config.mjs      # PostCSS configuration for Tailwind
└── README.md               # Basic project information
```

## App Directory (`/app`)

The main application code following Next.js App Router conventions.

```
app/
├── globals.css             # Global styles and Tailwind imports
├── layout.tsx              # Root layout component
├── page.tsx                # Homepage (public form)
├── countries.json          # Country list data
├── submitted/              # Thank you page after form submission
│   └── page.tsx
├── login/                  # Login page (placeholder)
├── admin/                  # Admin dashboard section
│   ├── index.css          # Admin-specific styles
│   ├── layout.tsx         # Admin layout with sidebar
│   ├── page.tsx           # Admin home page
│   ├── sidebar.tsx        # Admin navigation sidebar
│   ├── leads/             # Leads management
│   │   └── page.tsx
│   └── settings/          # Admin settings
│       └── page.tsx
├── api/                   # API routes
│   ├── auth/              # Authentication endpoints (placeholder)
│   │   ├── login/
│   │   ├── logout/
│   │   └── verify/
│   └── leads/             # Leads API
│       ├── route.ts       # GET /api/leads endpoint
│       └── leads.json     # Sample leads data
└── contexts/              # React contexts (currently empty)
```

## Public Directory (`/public`)

Static assets that are served directly by the web server.

```
public/
├── favicon.ico             # Website favicon
├── fonts/                  # Custom font files
│   ├── Gellix-Bold.woff
│   ├── Gellix-Medium.woff
│   └── Gellix-Regular.woff
└── images/                 # Image assets
    ├── alma-hero-bg.png    # Hero section background
    ├── alma-hero-bg.webp   # Hero background (WebP format)
    ├── alma-logo.svg       # Alma company logo
    ├── chev-down.svg       # Dropdown arrow icon
    ├── dice.png            # Form section icon
    ├── gradient-apple.svg  # Decorative gradient
    ├── heart.png          # Form section icon
    ├── info.png           # Information icon
    └── search-icon.svg    # Search functionality icon
```

## Documentation Directory (`/docs`)

Comprehensive project documentation created for this assessment.

```
docs/
├── LOCAL_SETUP.md         # Local development setup guide
├── DESIGN_DECISIONS.md    # Architecture and design choices
├── API_DOCUMENTATION.md   # API endpoints and data models
└── PROJECT_STRUCTURE.md   # This file - project organization
```

## Component Architecture

### Layout Hierarchy

```
RootLayout (app/layout.tsx)
├── Metadata configuration
├── Font loading (Gellix family)
├── Global CSS imports
└── Page-specific content
    └── AdminLayout (app/admin/layout.tsx)
        ├── Background styling
        ├── Sidebar (app/admin/sidebar.tsx)
        └── Page content area
```

### Page Components

#### Public Pages

- **Homepage** (`app/page.tsx`)

  - Immigration assessment form
  - Multi-section layout (hero, form fields, submission)
  - Integration with countries data

- **Submitted Page** (`app/submitted/page.tsx`)
  - Thank you page after form submission
  - Simple confirmation message

#### Admin Pages

- **Admin Home** (`app/admin/page.tsx`)

  - Dashboard overview (redirects to leads)

- **Leads Management** (`app/admin/leads/page.tsx`)

  - Lead data table with pagination
  - Search and filter functionality
  - Status management

- **Settings** (`app/admin/settings/page.tsx`)
  - Admin configuration options

### Shared Components

#### Sidebar Navigation (`app/admin/sidebar.tsx`)

- Navigation menu for admin section
- Logo display
- User profile indication
- Active page highlighting

## File Naming Conventions

### Next.js App Router Conventions

- `page.tsx` - Page components (accessible via URL)
- `layout.tsx` - Layout components (wrap child pages)
- `route.ts` - API route handlers
- `middleware.ts` - Route middleware

### Custom Conventions

- `index.css` - Section-specific styles
- `*.json` - Static data files
- Component names use PascalCase
- File names use kebab-case for assets

## CSS and Styling Structure

### Global Styles (`app/globals.css`)

```css
@import "tailwindcss"; /* Tailwind CSS imports */

:root {
  /* CSS custom properties */
  --color-apple: #d4d99b;
}

/* Component-specific styles */
input[type="text"] {
  ...;
} /* Form inputs */
select {
  ...;
} /* Dropdown styling */
button.form {
  ...;
} /* Form buttons */
table {
  ...;
} /* Data tables */
.pagination {
  ...;
} /* Pagination controls */
```

### Admin Styles (`app/admin/index.css`)

- Admin-specific component styles
- Table and layout customizations
- Admin dashboard theming

## Data Management

### Static Data Files

- **Countries** (`app/countries.json`)

  - List of countries for form dropdown
  - Format: `{ code: string, name: string }[]`

- **Leads** (`app/api/leads/leads.json`)
  - Sample lead data for development
  - 241 sample records with realistic data
  - Format: `{ name, submittedAt, status, country }[]`

## Configuration Files

### TypeScript (`tsconfig.json`)

- Next.js optimized TypeScript configuration
- Path mapping for clean imports
- Strict type checking enabled

### ESLint (`eslint.config.mjs`)

- Next.js recommended rules
- TypeScript integration
- Custom rule configurations

### Next.js (`next.config.ts`)

- Redirect configuration (`/admin` → `/admin/leads`)
- Build optimization settings
- Custom webpack configurations (if needed)

### PostCSS (`postcss.config.mjs`)

- Tailwind CSS processing
- CSS optimization for production

## Development Workflow

### File Organization Principles

1. **Co-location**: Related files grouped together
2. **Separation of concerns**: Logic, styles, and data separated
3. **Scalability**: Structure supports easy addition of new features
4. **Conventions**: Consistent naming and organization patterns

### Adding New Features

#### New Public Page

1. Create `app/new-page/page.tsx`
2. Add any page-specific styles to `app/globals.css`
3. Update navigation if needed

#### New Admin Page

1. Create `app/admin/new-section/page.tsx`
2. Add navigation link to `app/admin/sidebar.tsx`
3. Add any admin-specific styles to `app/admin/index.css`

#### New API Endpoint

1. Create `app/api/endpoint-name/route.ts`
2. Implement HTTP methods (GET, POST, etc.)
3. Add TypeScript interfaces for data models

## Dependencies Overview

### Production Dependencies

```json
{
  "@jsonforms/core": "^3.6.0", // Form handling library
  "@jsonforms/material-renderers": "^3.6.0",
  "@jsonforms/react": "^3.6.0",
  "@jsonforms/vanilla-renderers": "^3.6.0",
  "clsx": "^2.1.1", // Conditional CSS classes
  "next": "15.4.6", // React framework
  "react": "19.1.0", // UI library
  "react-dom": "19.1.0" // React DOM bindings
}
```

### Development Dependencies

```json
{
  "@eslint/eslintrc": "^3", // ESLint configuration
  "@tailwindcss/postcss": "^4", // Tailwind CSS processing
  "@types/node": "^20", // Node.js type definitions
  "@types/react": "^19", // React type definitions
  "@types/react-dom": "^19", // React DOM type definitions
  "eslint": "^9", // Code linting
  "eslint-config-next": "15.4.6", // Next.js ESLint rules
  "tailwindcss": "^4", // Utility-first CSS framework
  "typescript": "^5" // Static type checking
}
```

## Build Output

### Production Build (`/.next`)

- Optimized JavaScript bundles
- Static assets with hashing
- Server-side rendering artifacts
- Route manifests and metadata

### Development Build

- Hot reload capabilities
- Source maps for debugging
- Unoptimized assets for fast rebuilds

## Best Practices Followed

### File Organization

- Logical grouping of related components
- Clear separation between public and admin sections
- API routes co-located with related functionality

### Code Structure

- TypeScript interfaces for type safety
- Consistent component patterns
- Reusable styling approaches

### Asset Management

- Optimized image formats (WebP fallbacks)
- Custom font loading with fallbacks
- SVG icons for scalability

### Performance

- Next.js automatic code splitting
- Static asset optimization
- Efficient bundle organization

---

This structure provides a solid foundation for development while maintaining scalability and organization as the application grows.
