# RealtyPilot - Real Estate Automation Platform

A professional real estate automation platform designed to help real estate agencies streamline their lead management and client interaction processes. Built with modern web technologies including React, TypeScript, and Vite.

## 🚀 Features

- **Lead Capture Form**: Attractive landing page with lead capture functionality
- **Agent Dashboard**: Comprehensive dashboard for managing leads and prospects
- **Automated Email Responses**: SendGrid integration for automated lead notifications
- **Lead Management**: Track lead status (new, contacted, scheduled, closed)
- **Search & Filtering**: Advanced search and filtering capabilities
- **Responsive Design**: Fully responsive interface optimized for desktop and mobile
- **Real-time Updates**: React Query for efficient data fetching and real-time updates
- **Authentication**: Secure user management system
- **Database Integration**: PostgreSQL/SQLite support with Drizzle ORM

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling and development server
- **TailwindCSS** for styling
- **shadcn/ui** components built on Radix UI
- **React Hook Form** with Zod validation
- **React Query** for state management
- **Wouter** for client-side routing

### Backend
- **Node.js** with Express.js
- **TypeScript** throughout
- **Drizzle ORM** with PostgreSQL/SQLite
- **Passport.js** for authentication
- **SendGrid** for email automation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd RealtyPilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DATABASE_URL="your_database_connection_string"
   
   # Email Configuration (optional)
   SENDGRID_API_KEY="your_sendgrid_api_key"
   
   # Authentication
   SESSION_SECRET="your_session_secret"
   REPL_ID="your_client_id"
   REPLIT_DOMAINS="your_domain"
   
   # Server Configuration
   PORT=5000
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

## 🚀 Development

### Start the development server
```bash
npm run dev
```
This starts the Vite development server on `http://localhost:5173`

### Start the backend server (if needed)
```bash
npm run server:dev
```
This starts the Express server on `http://localhost:5000`

### Other useful commands
```bash
npm run build        # Build for production
npm run preview      # Preview production build
npm run check        # Type checking
npm run clean        # Clean build artifacts
```

## 🏗️ Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build locally**
   ```bash
   npm run preview
   ```

The build output will be in the `dist/` directory, ready for deployment.

## 🌐 Deployment

### Netlify Deployment

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Configure build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`

3. **Set Environment Variables**
   In Netlify dashboard → Site settings → Environment variables:
   ```
   DATABASE_URL=your_neon_database_url
   SENDGRID_API_KEY=your_sendgrid_key
   SESSION_SECRET=your_session_secret
   ```

### Render Deployment

1. **Push to GitHub** (same as above)

2. **Connect to Render**
   - Go to [Render](https://render.com)
   - Click "New Static Site"
   - Connect your GitHub repository
   - Configure:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`

3. **Set Environment Variables**
   In Render dashboard → Environment tab, add the same variables as above.

## 🔧 Environment Variables

### Required Variables
- `DATABASE_URL`: PostgreSQL or SQLite connection string
- `SESSION_SECRET`: Secret key for session management

### Optional Variables
- `SENDGRID_API_KEY`: For email automation (falls back to console logging)
- `REPL_ID`: Client ID for authentication
- `REPLIT_DOMAINS`: Allowed domains for authentication
- `PORT`: Server port (default: 5000)

### Database Setup

#### Option 1: Neon Database (Recommended for production)
1. Create account at [Neon Console](https://console.neon.tech/)
2. Create a new database project
3. Copy the connection string to `DATABASE_URL`

#### Option 2: Local SQLite (Development)
```env
DATABASE_URL="file:./local.db"
```

## 📁 Project Structure

```
RealtyPilot/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions
│   │   └── main.tsx        # Application entry point
│   └── index.html
├── server/                 # Backend Express application
│   ├── db.ts              # Database configuration
│   ├── routes.ts          # API routes
│   ├── emailService.ts    # Email automation
│   └── index.ts           # Server entry point
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schema
├── attached_assets/       # Static assets
├── dist/                  # Build output (generated)
└── package.json
```

## 🎯 Key Features Explained

### Lead Capture
- Professional landing page with contact form
- Form validation with Zod schemas
- Automatic lead storage in database
- Email confirmations to leads

### Agent Dashboard
- View all leads with status tracking
- Search and filter functionality
- Lead status updates (new → contacted → scheduled → closed)
- Real-time data updates

### Email Automation
- Automated welcome emails to new leads
- Agent notifications for new leads
- Professional HTML email templates
- Graceful fallback if SendGrid not configured

## 🔒 Security Features

- Session-based authentication
- CSRF protection
- Input validation and sanitization
- Secure environment variable handling
- SQL injection prevention with Drizzle ORM

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 🎉 Demo

Visit the live demo: [Your Deployed URL]

---

**Built with ❤️ for real estate professionals**
