# Tiger Advisory Portal

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-06B6D4?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.1.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-2.39.1-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)

## Overview

The Tiger Advisory Portal is an internal web application for Tiger Advisory team members to manage notes, todos, deal updates, and access frequently used resources. It features a modern dark-themed UI with authentication, shared team content, and personal workspaces.

## Features

- 🔐 **Authentication**: Secure user login and registration with Supabase Auth
- 📝 **Notes**: Create, edit, and delete personal notes or share them with the team
- ✅ **Todos**: Manage personal tasks with completion tracking
- 💼 **Deals**: Submit and track deal updates with webhook integration
- 🔗 **Quick Links**: Access and share frequently used resources
- 📅 **Calendar**: View and manage important dates and events
- 🎨 **Dark Theme**: Modern, accessible UI with dark mode by default

## Tech Stack

- **Frontend**: 
  - React 18 with Hooks
  - React Router for navigation
  - Vite for fast development and building
  - Tailwind CSS for styling with custom theming
  - Lucide React for icons

- **Backend & Database**:
  - Supabase for authentication, database, and storage
  - PostgreSQL database with Row Level Security (RLS)
  - Supabase Storage for file uploads

- **Development Tools**:
  - ESLint and Prettier for code quality
  - PostCSS for CSS processing
  - TypeScript for type safety (optional)
  - React Hot Toast for notifications

## Getting Started

### Prerequisites

- Node.js 16+ (LTS recommended)
- npm 7+ or yarn 1.22+
- Supabase account (for backend services)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/tiger-advisory-portal.git
   cd tiger-advisory-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update the Supabase credentials with your project details
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The app will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
# or
yarn build
```

This will create an optimized production build in the `dist` directory.

## Project Structure

```
src/
├── assets/          # Static assets (images, fonts, etc.)
├── components/      # Reusable UI components
│   ├── ui/          # Base UI components (buttons, cards, etc.)
│   └── ...
├── contexts/        # React context providers
├── hooks/           # Custom React hooks
├── lib/             # Utility functions and configurations
├── pages/           # Page components
├── services/        # API and service integrations
├── styles/          # Global styles and themes
└── App.jsx         # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL | Yes | - |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous/public key | Yes | - |
| `VITE_API_URL` | Backend API URL (if using custom backend) | No | - |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Supabase](https://supabase.com/) for the amazing backend services
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vite](https://vitejs.dev/) for the fast development experience
- [React](https://reactjs.org/) for the UI library
- [Lucide](https://lucide.dev/) for the beautiful icons
## Phase 1 Technical Stack
- Frontend: React with TypeScript
- UI Framework: Tailwind CSS with custom dark theme
- Component Library: Custom components based on Shadcn UI
- State Management: React Query for server state, React Context for auth
- Backend: Supabase for authentication, database, and storage
- API Integration: Webhook support for deal updates

## Phase 2 Core Features
## Phase 2.1 Authentication System
- User registration and login using email/password through Supabase Auth
- Protected routes that redirect unauthenticated users to login page
- Persistent session management
- Logout functionality
## Phase 2.2 Notes Management
- Create, read, update, and delete personal notes
- Option to share notes with the entire team
- Rich text editing for note content
- Shared notes appear as "Company Announcements" for all users
- Personal notes visible only to the creator
## Phase 2.3 Todo Management
- Create, mark complete/incomplete, and delete todos
- Todo items display creation date and completion status
- Each todo is tied to a specific user
- Visual differentiation between completed and pending todos
## Phase 2.4 Deal Updates
- Form to submit new deal updates with deal name and details
- Support for existing deal selection or creation of new deals
- Integration with Make.com webhook (endpoint: https://hook.us1.make.com/8rqenk5h8x6p8ufi4is3linyafryfm4k)
- Webhook payload format: {deal_name: string, deal_update: string, user_email: string}
- Storage of deal updates in Supabase database
## Phase 2.5 Quick Links System

The Quick Links system provides an organized way to store and access frequently used resources. It's fully integrated with the application's authentication system and supports both personal and shared links.

### Features

- **Categorized Organization**: Links are automatically organized into categories for easy navigation
- **Personal & Shared Links**:
  - Personal links are only visible to the creator
  - Shared links are visible to all authenticated users
- **Intuitive Interface**:
  - Clean card-based layout
  - Visual indicators for shared/private status
  - Search and filter functionality
  - Responsive design works on all screen sizes

### Categories

Default categories include:
- Recruitment
- Sales
- Forms
- Documentation
- Tools
- Other

Users can also create custom categories when adding new links.

### Technical Implementation

- **Frontend**:
  - React components built with Tailwind CSS
  - Context API for state management
  - Responsive grid layout
  - Real-time updates using Supabase subscriptions

- **Backend**:
  - Supabase PostgreSQL database with Row Level Security (RLS)
  - Secure API endpoints for CRUD operations
  - User-based access control

### Usage

1. **Adding a New Link**:
   - Click the "Add Link" button
   - Enter the link name and URL
   - Select a category or create a new one
   - Choose whether to share the link with all users
   - Click "Add Link"

2. **Editing a Link**:
   - Hover over a link and click the edit icon
   - Update the link details
   - Click "Update Link" to save changes

3. **Deleting a Link**:
   - Hover over a link and click the delete icon
   - Confirm the deletion when prompted

4. **Searching and Filtering**:
   - Use the search bar to find links by name or URL
   - Filter links by category using the category selector
   - Toggle between all links and specific categories

### Security

- All database operations are protected by Row Level Security (RLS)
- Users can only delete their own links
- Shared links are read-only for non-owners
- All database queries are parameterized to prevent SQL injection
rm -rf node_modules/.vite
npm run dev
## Phase 2.6 Sidebar Navigation
- Collapsible sidebar for better screen space utilization
- Categorized navigation with accordion expansion
- Default navigation categories and links
- Integration with quick links system
- Visual differentiation for shared links
## Phase 2.7 Calendar View
- Monthly calendar with date selection
- U.S. holiday marking and display
- Visual indication of current day and selected date
## Phase 2.8 World Clock
- Display of time in multiple time zones:
    Los Angeles (LA)
 New York (NYC)
 Ahmedabad (India)
 Tokyo (Japan)
- Auto-updating times every minute

### Phase 3 - User Interface Requirements
#### Phase 3.1 - Theme
Dark theme with purple accent colors
Primary accent color: #8B5CF6 (purple)
Background colors: Dark gray/black (#1A1E23, #0F1119)
Text colors: White with varying opacity for hierarchy
#### Phase 3.2 - Layout
Sidebar navigation on the left side (collapsible)
Main content area with grid layout
Multi-column layout on larger screens
Single column on mobile devices
#### Phase 3.3 - Components
Modal dialogs for adding/editing items
Cards for displaying notes and todos
Accordion components for sidebar categories
Dropdown menus and select components
Toast notifications for feedback
Custom buttons with hover effects
Calendar with holiday indicators
World clock display

### Phase 4 - Database Structure

Notes Table
id (primary key)
content (text)
user_id (references auth.users)
created_at (timestamp)
updated_at (timestamp)
is_shared (boolean)

ToDo Table
id (primary key)
content (text)
user_id (references auth.users)
completed (boolean)
created_at (timestamp)
updated_at (timestamp)
completed_at (timestamp, nullable)

quick_links Table
id (primary key)
name (text)
url (text)
category (text)
user_id (references auth.users)
is_shared (boolean)
created_at (timestamp)
updated_at (timestamp)

tiger_deals Table
id (primary key)
deal_name (text)
deal_update (text, nullable)
user_id (references auth.users)
created_at (timestamp)
updated_at (timestamp)
account (text, nullable)
contact (text, nullable)

### Phase 5 - Data Visibility Rules
#### Phase 5.1 Notes
Personal notes: visible only to the creator
Shared notes: visible to all users as "Company Announcements"

#### Phase 5.2 Todos
Visible only to the user who created them

#### Phase 5.3 Quick Links
Personal links: visible only to the creator
Shared links: visible to all users under their respective categories

#### Phase 5.4 Deals
All deals visible in the dropdown when adding a new deal update

### Phase 6 - New UI theme
The Tactical Dashboard is a web application designed for managing and monitoring tactical operations, agents, and intelligence activities. It provides a centralized interface for users to access various sections, including the Command Center, Agent Network, Operations, Intelligence, and Systems.

To use the app, users can navigate through a sidebar that allows them to switch between different sections. The sidebar can be collapsed for a more compact view. Each section contains relevant information and functionalities, such as agent status, mission details, and intelligence reports. Users can interact with various components, such as buttons for deploying agents, filtering data, and viewing detailed reports.

The app is built using React and TypeScript, leveraging modern web technologies for a responsive and dynamic user experience. It utilizes a component-based architecture, with reusable UI components for cards, buttons, inputs, and badges. The application also incorporates icons from the Lucide library for visual representation of different functionalities.

Key features of the Tactical Dashboard include:
- A collapsible sidebar for easy navigation between sections.
- A Command Center that displays an overview of agent allocation and mission activity.
- An Agent Network section for managing and monitoring field operatives, including search and filter capabilities.
- An Operations section for planning and executing missions, with detailed progress tracking.
- An Intelligence section for accessing classified reports and threat analysis.
- A Systems section for monitoring infrastructure health and performance metrics.

Overall, the Tactical Dashboard serves as a comprehensive tool for tactical operations management, providing users with the necessary insights and controls to effectively oversee their activities.