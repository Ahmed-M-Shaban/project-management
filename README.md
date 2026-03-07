# Project Management App

A modern, full-stack project management platform built with cutting-edge technologies and best practices. Manage projects, tasks, teams, and timelines with an intuitive interface and powerful features.

## 🚀 Project Overview

Project Management App is a comprehensive solution for organizing and tracking work:

- **Web Client** - Full-featured project management interface
- **Backend Server** - RESTful API with comprehensive features
- Manage projects, tasks, teams, and track progress
- Multiple view options (board, list, table, timeline)
- Priority-based task organization
- Team and user management
- Secure authentication with Clerk

## 🏗️ Architecture

```
Project Management App/
├── client/         # Next.js Frontend Application
└── server/         # Node.js + Express API Backend
```

## 🛠️ Technology Stack

### Frontend

- **Client Website**: Next.js 16 + TypeScript + Material-UI (MUI)
- **Authentication**: Clerk
- **State Management**: Redux Toolkit
- **Data Visualization**: Recharts, Gantt-task-react
- **Utilities**: date-fns, lodash, Lucide React icons
- **Drag & Drop**: react-dnd

### Backend

- **Server**: Node.js + Express.js + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk JWT verification
- **API Structure**: RESTful endpoints for all resources

# 🔐 Authentication (Clerk)

This project uses **Clerk** for secure user authentication and session management.

Clerk provides:

-   User sign-up and sign-in
-   Secure session handling
-   JWT token generation
-   Authentication middleware
-   Webhook events for syncing users with the backend database

### Authentication Flow

    User signs up / logs in
    ↓
    Clerk authentication
    ↓
    Clerk generates JWT token
    ↓
    Next.js client attaches token to API request
    ↓
    Express backend verifies token
    ↓
    Protected API route executes

# 👤 User Synchronization (Clerk Webhooks)

When a user registers, the application uses **Clerk Webhooks** to automatically create the user in the database.

Event used:

    user.created

Flow:

    User signs up
    ↓
    Clerk
    ↓
    Webhook event
    ↓
    Express server receives event
    ↓
    User created in PostgreSQL

This keeps the database synchronized with Clerk users.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL (local or cloud-hosted)

### 1. Clone the Repository

```bash
cd "Project Management App"
```

#### 🔧 Configuration

#### Environment Variables

#### Server (.env)

```bash
NODE_ENV=development
PORT=8000
DATABASE_URL="postgresql://user:password@localhost:5432/projectmanagement"

CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxx # if you don't know how to get it it's in configuration section
```

#### Clerk Webhook Setup

- Start Backend Server
  ```
    npm run dev
  ```

- Expose the Server Using ngrok
  ```
    ngrok http 8000
  ```

  Example public URL:
  ```
    https://abc123.ngrok-free.app
  ```

- Configure Clerk Webhook

  Go to:
    Clerk Dashboard → Webhooks → Add Endpoint

  Add endpoint:
    
    https://abc123.ngrok-free.app/webhooks/clerk

  Subscribe to events:
  ```
    user.created
  ```

- Add Webhook Secret to Server Environment
  ```
    CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxx
  ```

#### Client (.env.local)

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxx
```

### 2. Setup Backend Server

```bash
cd server
npm install
npx prisma migrate dev --name init
npx prisma generate
npm run seed
npm run dev  # Starts on http://localhost:8000
```

Use this command for resetting ID in database:

```bash
SELECT setval(pg_get_serial_sequence('"[DATA_MODEL_NAME_HERE]"', 'id'), coalesce(max(id)+1, 1), false) FROM "[DATA_MODEL_NAME_HERE]";
```

### 3. Setup Client Website

```bash
cd client
npm install
npm run dev  # Starts on http://localhost:3000
```

## 📱 Application Details

### 🌐 Client Website (Port 3000)

**Purpose**: Full-featured project management interface

- **Technology**: Next.js 16 + TypeScript + Material-UI
- **Features**: 
  - Project management with multiple view options
  - Task creation, assignment, and tracking
  - Priority-based task organization
  - Gantt chart timeline view
  - Search and filtering capabilities
  - Team and user management
  - User profiles and settings
- **Access**: `http://localhost:3000`
- **Start Command**: `npm run dev`

### 🔧 Backend Server (Port 8000)

**Purpose**: RESTful API for project management operations

- **Technology**: Node.js + Express + PostgreSQL + Prisma
- **Features**: 
  - Project CRUD operations
  - Task management and assignment
  - User authentication and team management
  - Search functionality
  - Team collaboration
  - Data persistence with PostgreSQL
- **Access**: `http://localhost:8000`
- **Start Command**: `npm run dev`

## 📋 Features Overview

### Project Management

- 📊 Project Dashboard with Overview
- 📋 Task Management (Create, Update, Delete)
- 👥 Team & User Management
- 🏷️ Priority-based Task Organization (Urgent, High, Medium, Low, Backlog)
- 🔍 Search & Filtering Capabilities
- 📈 Gantt Chart Timeline View
- 🎯 Multiple View Options (Board, List, Table, Timeline)
- 📆 Date & Timeline Tracking
- 🔗 Task Dependencies & Assignments
- 📝 Task Comments & Attachments

### Team Collaboration

- 👨‍💼 User Profiles & Settings
- 🏢 Team Organization
- 📊 Role-based Features
- 🤝 Task Assignment & Collaboration
- 📱 Responsive Design for All Devices

## 🚀 Deployment

### Development

All applications are configured for local development with hot reload enabled:

- **Frontend**: Runs on `http://localhost:3000`
- **Backend**: Runs on `http://localhost:8000`
- **Database**: PostgreSQL (configure via `.env`)

### Production

Ready for deployment on:

- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Railway, Render, DigitalOcean, AWS, Heroku
- **Database**: PostgreSQL (AWS RDS, Railway, Supabase, etc.)

## 🤝 Contributing

1. Create your feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 Project Structure

### Client Side (`/client`)

- **app**: Next.js app directory with pages and layouts
  - Organized by features: projects, tasks, teams, priority, timeline, search, users, settings
- **components**: Reusable React components
  - Header, Navbar, Sidebar, Modal, TaskCard, ProjectCard, UserCard
- **state**: Redux store and API integration
- **lib**: Utility functions

### Server Side (`/server`)

- **src**: Source files
  - **controllers**: Business logic for projects, tasks, teams, users, search
  - **routes**: API endpoints
- **prisma**: Database schema and migrations
  - **schema.prisma**: Database model definitions
  - **migrations**: Database migration files
  - **seedData**: Sample data for development

## 📞 Support

If you have any questions or need help:

- 📧 Create an issue in this repository
- 💬 Check existing documentation
- 🚀 Feel free to contribute improvements

## 📜 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Following industry best practices
- Designed for scalability and maintainability

---

**Happy Project Managing! 🚀**
