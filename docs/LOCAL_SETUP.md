# Local Development Setup Guide

This guide will help you set up and run the Alma Frontend Assessment application locally on your machine.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 18.0.0 or higher)

  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm** (comes with Node.js)

  - Verify installation: `npm --version`

- **Git** (for cloning the repository)
  - Download from [git-scm.com](https://git-scm.com/)

## Installation

1. **Clone the Repository**

   ```bash
   git clone <repository-url>
   cd chauncey-assessment
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

   This will install all required dependencies including:

   - Next.js 15.4.6 (React framework)
   - React 19.1.0
   - JSONForms (form handling)
   - Tailwind CSS 4 (styling)
   - TypeScript 5 (type safety)

## Running the Application

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at:

- **Primary URL**: [http://localhost:3000](http://localhost:3000)

### Other Available Scripts

- **Build for Production**

  ```bash
  npm run build
  ```

- **Start Production Server**

  ```bash
  npm start
  ```

  _Note: Must run `npm run build` first_

- **Lint Code**
  ```bash
  npm run lint
  ```

## Application Structure

Once running, you can access:

- **Public Form**: [http://localhost:3000](http://localhost:3000)
  - Immigration assessment form for potential clients
- **Admin Dashboard**: [http://localhost:3000/admin](http://localhost:3000/admin)
  - Automatically redirects to [http://localhost:3000/admin/leads](http://localhost:3000/admin/leads)
  - View and manage submitted leads
  - Filter and paginate through applications

## Features Available Locally

### Public Interface

- Immigration case assessment form
- Multiple form sections (personal info, visa categories, help requests)
- File upload functionality for resumes
- Country selection dropdown
- Responsive design

### Admin Interface

- Leads management dashboard
- Search functionality (by name)
- Status filtering (Pending, Reached Out, Approved, Rejected)
- Pagination support
- Responsive table layout

## Development Features

- **Hot Reload**: Changes to code automatically refresh the browser
- **TypeScript**: Full type safety and IntelliSense support
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **ESLint**: Code linting and formatting
- **Custom Fonts**: Gellix font family loaded locally

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**

   ```bash
   # Kill process using port 3000
   npx kill-port 3000
   # Or run on different port
   npm run dev -- -p 3001
   ```

2. **Module not found errors**

   ```bash
   # Clear npm cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript errors**
   ```bash
   # Check TypeScript configuration
   npm run lint
   ```

### Performance Notes

- The development server uses Turbopack for faster builds
- First startup may take longer for initial compilation
- Subsequent changes compile very quickly

## Environment Configuration

Currently, the application runs with default configuration. No environment variables are required for local development.

## Browser Compatibility

The application is tested and works with:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data

The application uses static JSON files for development:

- Lead data: `app/api/leads/leads.json`
- Country list: `app/countries.json`

Changes to these files will be reflected immediately in the application.

---

**Need Help?**

- Check the [Project Structure Documentation](./PROJECT_STRUCTURE.md)
- Review the [Design Decisions](./DESIGN_DECISIONS.md)
- See [API Documentation](./API_DOCUMENTATION.md)
