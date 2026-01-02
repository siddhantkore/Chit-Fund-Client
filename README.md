# Chit Fund Management System - Frontend

A modern, production-ready React frontend for the Chit Fund Management System, built with TypeScript, Vite, and React Router. This frontend provides a comprehensive interface for managing chit funds, users, memberships, auctions, payments, loans, and more.

## Features

### Core Functionality

- **Authentication & Authorization**
  - HTTP Basic Authentication
  - Role-based access control (ADMIN, MEMBER, ACCOUNTANT)
  - Session management with secure credential storage
  - Protected routes with authentication guards

- **User Management** (Admin only)
  - Create, view, update, and delete users
  - Change user passwords
  - View user profiles and activity

- **Chit Group Management**
  - Create and manage chit groups
  - Search and filter groups by name and status
  - Update group status (ACTIVE, PENDING, COMPLETED, INACTIVE)
  - View group details and statistics

- **Membership Management**
  - Add/remove members from groups
  - Update membership status
  - View all groups a user belongs to

- **Auction Management** (Admin only)
  - Create auction records
  - View auctions by group or winner
  - Delete auctions

- **Payment Management**
  - Record payments with various payment modes
  - Filter payments by group and user
  - Update payment status
  - Track payment history

- **Fund Administration** (Admin only)
  - View all funds
  - Update fund amounts and interest rates
  - View fund details and statistics

- **Loan Tracking**
  - View all loans for a user
  - View loans by group (for admins/accountants)
  - Real-time payable amount calculations
  - Loan details and history

- **Ledger System**
  - View all ledger entries
  - Filter by group, user, or user+group combination
  - Summary calculations (total credit, debit, balance)
  - Chronological entry listing

- **Notifications**
  - Inbox for user notifications
  - Unread notification count with badge
  - Mark notifications as read
  - Notification configuration management (Admin only)

- **Group Chat**
  - Real-time chat per chit group
  - Polling-based message updates
  - Message history with timestamps
  - Send messages to group members

- **Dashboard**
  - Financial summaries across all member groups
  - Real-time contribution and loan tracking
  - Estimated profit share calculations

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Routing**: React Router DOM 7
- **HTTP Client**: Axios
- **Styling**: CSS with CSS Variables
- **Code Quality**: ESLint with TypeScript support

## Prerequisites

- Node.js 18+ and npm
- Backend API running (see [Chit-Fund-Software Backend](https://github.com/siddhantkore/Chit-Fund-Software))

## Installation

1. Clone the repository and navigate to the frontend directory:
```bash
cd chit-client
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
Create a `.env` file in the `chit-client` directory:
```env
VITE_API_BASE_URL=http://localhost:8080
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

## Building for Production

1. Build the application:
```bash
npm run build
```

2. Preview the production build:
```bash
npm preview
```

3. The production files will be in the `dist` directory, ready to be served by any static file server.

## Project Structure

```
chit-client/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Base UI components (Button, Input, Card, etc.)
│   │   ├── layout/       # Layout components (AppShell, ProtectedLayout, etc.)
│   │   ├── navigation/   # Navigation components (AppNavigation, UserMenu)
│   │   └── auth/         # Authentication components
│   ├── pages/            # Page components
│   │   ├── Auth/         # Login and registration pages
│   │   ├── Home/         # Dashboard
│   │   ├── Users/        # User management pages
│   │   ├── ChitGroups/   # Chit group management pages
│   │   ├── Memberships/  # Membership pages
│   │   ├── Auctions/     # Auction management pages
│   │   ├── Payments/     # Payment pages
│   │   ├── Funds/        # Fund administration pages
│   │   ├── Loans/        # Loan tracking pages
│   │   ├── Ledger/       # Ledger browsing pages
│   │   ├── Notifications/# Notification pages
│   │   └── Chat/         # Group chat pages
│   ├── services/         # API service functions
│   ├── types/            # TypeScript type definitions
│   ├── hooks/            # Custom React hooks
│   ├── context/          # React Context providers
│   ├── lib/              # Utility libraries (API client, error handling)
│   ├── utils/            # Utility functions (formatting, validation)
│   ├── styles/           # Global styles and design tokens
│   ├── routes/           # Route configuration
│   └── config/           # Configuration files
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Architecture

### API Client

The application uses a centralized Axios instance (`src/lib/apiClient.ts`) configured with:
- Base URL from environment variables
- Request interceptor for HTTP Basic Auth headers
- Response interceptor for centralized error handling
- Automatic error normalization from Spring Boot backend

### State Management

- **Authentication State**: React Context (`AuthContext`) for global user state
- **Toast Notifications**: React Context (`ToastProvider`) for user feedback
- **Component State**: React hooks (useState, useEffect) for local state

### Routing

- Public routes: `/`, `/login`, `/register`
- Protected routes: `/app/*` (requires authentication)
- Role-based route protection: Admin-only routes use `AdminOnly` component

### Error Handling

All API errors are normalized and displayed consistently:
- Network errors → user-friendly messages
- 400 Bad Request → validation error messages
- 401 Unauthorized → redirect to login
- 403 Forbidden → access denied message
- 404 Not Found → resource not found message
- 500+ Server Errors → generic error message

### Form Validation

Client-side validation synced with backend constraints:
- Email format validation
- Phone number validation (10-15 digits)
- Username validation (3-30 alphanumeric with underscores/hyphens)
- Password minimum length validation
- Required field validation

### UI/UX Features

- **Loading States**: Consistent loading spinners across all pages
- **Error States**: Retry functionality for failed API calls
- **Empty States**: Contextual messages and action buttons
- **Toast Notifications**: Success and error feedback for all CRUD operations
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Accessibility**: ARIA labels, keyboard navigation, focus indicators

## User Roles

- **ADMIN**: Full access to all features including user management, auctions, funds, and notification configuration
- **MEMBER**: Access to personal dashboard, memberships, loans, payments, notifications, and group chat
- **ACCOUNTANT**: Similar to MEMBER with additional access to group-level financial data

## Development

### Code Style

The project uses ESLint with TypeScript support. Run linting:
```bash
npm run lint
```

### Environment Variables

- `VITE_API_BASE_URL`: Base URL for the backend API (default: `http://localhost:8080`)

## Backend Integration

This frontend is designed to work with the Spring Boot backend. Ensure:
1. The backend is running and accessible at the configured API base URL
2. CORS is properly configured on the backend for the frontend origin
3. HTTP Basic Authentication is enabled on the backend

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is part of the Chit Fund Management System.

## Contributing

This is a production-ready frontend built according to enterprise standards. When contributing:
- Follow the existing code structure and patterns
- Ensure all new features include proper error handling and loading states
- Add appropriate TypeScript types
- Test responsive design on multiple screen sizes
- Verify accessibility compliance

## Support

For issues or questions, please refer to the main [Chit-Fund-Software repository](https://github.com/siddhantkore/Chit-Fund-Software).
