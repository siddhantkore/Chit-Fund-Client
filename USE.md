# Chit Fund Management System - User Guide & Workflow

Complete workflow documentation for using the Chit Fund Management System frontend.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Authentication & User Roles](#authentication--user-roles)
3. [Admin Workflows](#admin-workflows)
4. [Member Workflows](#member-workflows)
5. [Accountant Workflows](#accountant-workflows)
6. [Common Operations](#common-operations)
7. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Prerequisites

1. **Backend Server**: Ensure the Spring Boot backend is running on `http://localhost:8080` (or your configured backend URL)
2. **Frontend Setup**: Complete the installation steps from README.md
3. **Environment Configuration**: Create a `.env` file with:
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```

### First-Time Setup

1. **Start Backend**:
   ```bash
   # Navigate to backend directory
   cd /path/to/chit-fund-backend
   ./mvnw spring-boot:run
   ```

2. **Start Frontend**:
   ```bash
   # Navigate to frontend directory
   cd chit-client
   npm install
   npm run dev
   ```

3. **Access Application**:
   - Frontend: http://localhost:5173
   - Backend API Docs: http://localhost:8080/swagger-ui.html

---

## Authentication & User Roles

### User Registration

1. Navigate to the landing page (`/`)
2. Click **"Sign Up"** or navigate to `/register`
3. Fill in the registration form:
   - **Full Name**: Your complete name
   - **Username**: Unique username (3-30 characters, alphanumeric with underscores/hyphens)
   - **Email**: Valid email address
   - **Phone**: 10-15 digit phone number
   - **Password**: Minimum 6 characters
   - **Role**: Select ADMIN, MEMBER, or ACCOUNTANT
4. Click **"Create account"**
5. You will be automatically logged in after successful registration

### User Login

1. Navigate to `/login` or click **"Log In"** from the landing page
2. Enter your **username** and **password**
3. Click **"Log in"**
4. You will be redirected to the dashboard

### User Roles & Permissions

#### ADMIN
- **Full Access**: All features
- **User Management**: Create, view, update, delete users
- **Chit Group Management**: Full CRUD operations
- **Auction Management**: Create and delete auctions
- **Fund Administration**: Update fund amounts and interest rates
- **Notification Configuration**: Manage notification settings per group
- **Group Loans**: View all loans within groups

#### MEMBER
- **Personal Dashboard**: View financial summaries across all groups
- **My Memberships**: View all groups they belong to
- **My Loans**: View personal loans and payable amounts
- **Payments**: Record and view personal payments
- **Notifications**: View and manage personal notifications
- **Group Chat**: Participate in group discussions
- **Ledger**: View personal ledger entries

#### ACCOUNTANT
- **Similar to MEMBER** with additional:
- **Group Loans**: View all loans within groups
- **Group Ledger**: Access group-level financial data

### Logout

1. Click on your username/avatar in the top-right corner
2. Click **"Sign out"**
3. You will be redirected to the landing page

---

## Admin Workflows

### 1. User Management

#### Create a New User

1. Navigate to **Users** in the sidebar
2. Click **"Add user"** button
3. Fill in user details:
   - Full name, username, email, phone
   - Password (minimum 6 characters)
   - Role (ADMIN, MEMBER, or ACCOUNTANT)
4. Click **"Create user"**
5. User will be created and listed

#### View User Details

1. Navigate to **Users**
2. Find the user in the list
3. Click **"View"** button
4. View complete user profile including:
   - Basic information
   - Role and registration date
   - Change password option (for user's own account)

#### Edit User Profile

1. Navigate to **Users** → **View** user
2. Click **"Edit profile"** link
3. Update name, email, or phone
4. Click **"Update user"**
5. Changes will be saved and reflected

#### Delete User

1. Navigate to **Users**
2. Find the user to delete
3. Click **"Delete"** button
4. Confirm deletion in the dialog
5. User and related records will be removed (cascade delete)

### 2. Chit Group Management

#### Create a New Chit Group

1. Navigate to **Chit Groups** in the sidebar
2. Click **"Create group"** button
3. Fill in group details:
   - **Name**: Group name (e.g., "Monthly Chit 2024")
   - **Duration**: Number of months
   - **Monthly Amount**: Monthly contribution amount (INR)
   - **Total Members**: Maximum number of members
   - **Start Date**: When the group begins
4. Click **"Create group"**
5. Group will be created with a unique group code
6. A fund will be automatically created for this group

#### Search Chit Groups

1. Navigate to **Chit Groups**
2. Use the **search bar** to search by group name
3. Or use the **status filter** dropdown to filter by:
   - ACTIVE
   - PENDING
   - COMPLETED
   - INACTIVE
4. Click **"Search"** to apply filters

#### Update Group Status

1. Navigate to **Chit Groups** → Click **"View"** on a group
2. In the **"Update Status"** section:
   - Select new status from dropdown
   - Click **"Update Status"**
3. Status will be updated immediately

#### Edit Group Details

1. Navigate to **Chit Groups** → Click **"View"** on a group
2. Click **"Edit group"** link
3. Update group information
4. Click **"Update group"**

#### Manage Group Members

1. Navigate to **Chit Groups** → Click **"View"** on a group
2. Click **"Manage members"** button
3. **Add Member**:
   - Select user from dropdown
   - Click **"Add member"**
4. **Remove Member**:
   - Find member in list
   - Click **"Remove"** button
   - Confirm removal
5. **Update Membership Status**:
   - Select status from dropdown next to member
   - Click **"Update status"**

#### Delete Chit Group

1. Navigate to **Chit Groups**
2. Find the group to delete
3. Click **"Delete"** button
4. Confirm deletion
5. **Warning**: This will cascade delete related records (memberships, auctions, payments, loans)

### 3. Auction Management

#### Create an Auction Record

1. Navigate to **Auctions** in the sidebar
2. Click **"Create auction"** button
3. Fill in auction details:
   - **Chit Group**: Select the group from dropdown
   - **Month**: Auction month number
   - **Winning Member**: Select member who won the auction
   - **Winning Amount**: Amount won in auction (INR)
   - **Commission**: Commission charged (INR)
   - **Auction Date**: Date of the auction
   - **Remark**: Optional notes
4. Click **"Create auction"**
5. Auction record will be created and displayed

#### View Auctions

1. Navigate to **Auctions**
2. **Filter Options**:
   - **By Group**: Select a group to see all auctions for that group
   - **By Winner**: Select a user to see all auctions they won
3. View auction details including:
   - Group name and month
   - Winner information
   - Winning amount and commission
   - Auction date

#### Delete Auction

1. Navigate to **Auctions**
2. Find the auction to delete
3. Click **"Delete"** button
4. Confirm deletion

### 4. Fund Administration

#### View All Funds

1. Navigate to **Funds** in the sidebar
2. View list of all funds with:
   - Fund name and associated group
   - Total amount
   - Interest rate
   - Cycle period

#### Update Fund Details

1. Navigate to **Funds** → Click **"View details"** on a fund
2. **Update Total Amount**:
   - Enter new amount
   - Click **"Update amount"**
3. **Update Interest Rate**:
   - Enter new interest rate (percentage)
   - Click **"Update interest rate"**
4. Changes will be saved immediately

### 5. Notification Configuration

#### Create Notification Configuration

1. Navigate to **Notifications** → **Configuration** (admin only)
2. Click **"Create configuration"**
3. Fill in details:
   - **Chit Group**: Select the group
   - **Notification Type**: Select type
   - **Message Template**: Message to send
   - **Trigger Conditions**: When to send
4. Click **"Create configuration"**

#### Manage Notification Configurations

1. Navigate to **Notifications** → **Configuration**
2. View all configurations by group
3. **Edit**: Click on a configuration to edit
4. **Update**: Modify settings and save

---

## Member Workflows

### 1. Dashboard Overview

1. After logging in, you'll see your **Dashboard**
2. View financial summaries for all groups you're a member of:
   - **Total Contributions Paid**: Sum of all your payments
   - **Current Loan Payable**: Outstanding loan amount (if any)
   - **Estimated Profit Share**: Your share of group profits
3. Information is calculated in real-time as of today

### 2. My Memberships

1. Navigate to **My Memberships** in the sidebar
2. View all chit groups you belong to
3. For each group, see:
   - Group name and code
   - Membership status (ACTIVE, INACTIVE, etc.)
   - Join date
   - Group details (monthly amount, duration, total members)

### 3. My Loans

1. Navigate to **My Loans** in the sidebar
2. View summary of all your loans:
   - **Total Payable**: Sum of all outstanding loans
3. View detailed loan information for each group:
   - Group name
   - Current payable amount
   - Click to view full loan details

#### View Loan Details

1. From **My Loans**, click on a loan
2. View comprehensive loan information:
   - Loan amount
   - Interest calculations
   - Payment history
   - Current payable amount (updated daily)

### 4. Payments

#### Record a Payment

1. Navigate to **Payments** in the sidebar
2. Click **"Record payment"** button
3. Fill in payment details:
   - **Chit Group**: Select the group
   - **Member**: Your user will be pre-selected
   - **Amount**: Payment amount (INR)
   - **Payment Date**: Date of payment
   - **Payment Mode**: CASH, BANK_TRANSFER, UPI, CHEQUE, or OTHER
   - **Remark**: Optional notes
4. Click **"Record payment"**
5. Payment will be recorded and appear in the list

#### View Payment History

1. Navigate to **Payments**
2. **Filter Options**:
   - **By Group**: Select a group to see all payments for that group
   - **By User & Group**: Select user and group for specific payments
3. View payment details:
   - Amount and date
   - Payment mode
   - Status (PENDING, COMPLETED, FAILED)
   - Remark

#### Update Payment Status

1. Navigate to **Payments**
2. Find the payment to update
3. Click **"Update status"** dropdown
4. Select new status (PENDING, COMPLETED, FAILED)
5. Status will be updated immediately

### 5. Ledger

#### View Personal Ledger

1. Navigate to **Ledger** in the sidebar
2. **Filter Options**:
   - **By User**: View all your ledger entries
   - **By User and Group**: View entries for a specific group
3. View ledger summary:
   - **Total Credit**: Sum of all credits
   - **Total Debit**: Sum of all debits
   - **Balance**: Net balance (Credit - Debit)
   - **Entries**: Total number of entries
4. View detailed entries:
   - Entry type (CREDIT/DEBIT)
   - Amount
   - Group and user information
   - Entry date
   - Reference ID (if available)
   - Remarks

#### View Ledger Entry Details

1. From **Ledger** list, click **"View"** on an entry
2. View complete ledger entry details

### 6. Notifications

#### View Notifications

1. Navigate to **Notifications** in the sidebar
2. View all your notifications
3. **Unread Count Badge**: See unread count in the user menu (top-right)
4. Notifications show:
   - Message content
   - Type
   - Status (READ/UNREAD)
   - Created date/time

#### Mark Notification as Read

1. Navigate to **Notifications**
2. Find unread notification (highlighted)
3. Click **"Mark as read"** button
4. Notification status will update

### 7. Group Chat

#### Participate in Group Chat

1. Navigate to **Chat** in the sidebar
2. **Select Group**: Choose a chit group from dropdown
3. **View Messages**:
   - All messages load automatically
   - Messages auto-refresh every 3 seconds for new messages
   - Your messages appear on the right (highlighted)
   - Other members' messages appear on the left
4. **Send Message**:
   - Type your message in the input field
   - Click **"Send"** or press Enter
   - Message will appear immediately
5. **Message Features**:
   - See sender name for other users' messages
   - View timestamps (HH:MM format)
   - Auto-scroll to bottom on new messages

---

## Accountant Workflows

Accountants have access to all member features plus:

### 1. Group Loans

1. Navigate to **Group Loans** in the sidebar
2. **Select Group**: Choose a chit group from dropdown
3. View all loans within that group:
   - Member name
   - Loan amount
   - Current payable amount
   - Click to view detailed loan information

### 2. Group Ledger

1. Navigate to **Ledger**
2. Filter by **"By Group"** to view all ledger entries for a specific group
3. View group-level financial summaries and transactions

---

## Common Operations

### Changing Password

1. Click on your username/avatar → **"Profile settings"**
2. Or navigate to **Users** → **View** your user → **Change password** section
3. Fill in:
   - **Current Password**: Your current password
   - **New Password**: New password (minimum 6 characters)
   - **Confirm Password**: Re-enter new password
4. Click **"Change password"**
5. Password will be updated if current password is correct

### Viewing Financial Summaries

Financial summaries are calculated in real-time:

1. **Dashboard**: Personal summaries across all groups
2. **Reports**: Available through backend API (group-level summaries)

### Filtering and Searching

Most list pages support:
- **Search**: Type to search by name
- **Filter**: Use dropdowns to filter by status, group, user, etc.
- **Clear Filters**: Remove filters to see all items

### Error Handling

If you encounter errors:
1. **Network Errors**: Check backend is running and accessible
2. **401 Unauthorized**: You've been logged out, log in again
3. **403 Forbidden**: You don't have permission for this action
4. **404 Not Found**: Resource doesn't exist
5. **Validation Errors**: Check form fields for highlighted errors

Use the **"Try again"** button to retry failed operations.

---

## Troubleshooting

### Frontend Issues

#### Cannot Connect to Backend

1. **Check Backend Status**: Ensure Spring Boot backend is running
2. **Verify API URL**: Check `.env` file has correct `VITE_API_BASE_URL`
3. **Check CORS**: Ensure backend CORS configuration allows your frontend origin
4. **Browser Console**: Check for CORS or network errors in browser DevTools

#### Login Not Working

1. **Verify Credentials**: Check username and password are correct
2. **Check Backend**: Ensure user exists in backend database
3. **Clear Browser Data**: Clear cookies/localStorage if issues persist
4. **Check Network Tab**: Verify API requests are being sent correctly

#### Pages Not Loading

1. **Refresh Page**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
2. **Check Console**: Look for JavaScript errors in browser console
3. **Check Network**: Verify API calls are successful
4. **Clear Cache**: Clear browser cache and localStorage

### API Integration

#### CORS Errors

If you see CORS errors in browser console:

**Backend Solution**:
1. Ensure `CorsConfig.java` is properly configured
2. Check `application.properties` for CORS settings:
   ```properties
   app.cors.allowed-origins=http://localhost:5173,http://localhost:3000
   ```
3. For development, wildcard `*` should work with `CorsConfig`

**Frontend Solution**:
1. Use full URL in `.env`: `VITE_API_BASE_URL=http://localhost:8080`
2. Or configure Vite proxy (see `vite.config.ts` comments)

#### Authentication Issues

1. **Basic Auth Headers**: Verify API client is attaching Authorization headers
2. **Credentials Storage**: Check `authCredentials.ts` is working correctly
3. **Session Expiry**: Re-login if session expired

### Development Tips

#### Using Vite Proxy (Optional)

If you want to use relative paths in development:

1. Uncomment proxy configuration in `vite.config.ts`
2. Remove `VITE_API_BASE_URL` from `.env` (or set to empty)
3. Frontend will proxy `/api/*` requests to backend

#### Environment Variables

- **Development**: `VITE_API_BASE_URL=http://localhost:8080`
- **Production**: `VITE_API_BASE_URL=https://your-backend-domain.com`

### Common Form Validation Errors

- **Email**: Must be valid email format
- **Phone**: Must be 10-15 digits
- **Username**: 3-30 characters, alphanumeric with underscores/hyphens
- **Password**: Minimum 6 characters
- **Required Fields**: All marked fields must be filled

---

## Best Practices

### For Admins

1. **User Management**: 
   - Create users with appropriate roles
   - Keep user data updated
   - Remove inactive users periodically

2. **Chit Group Management**:
   - Create groups with realistic parameters
   - Update group status appropriately
   - Manage members carefully (affects loans/payments)

3. **Auction Records**:
   - Record auctions promptly
   - Verify winning amounts and commissions
   - Keep records accurate for ledger calculations

### For Members

1. **Payments**:
   - Record payments as soon as made
   - Verify payment amounts before submitting
   - Update payment status when confirmed

2. **Loans**:
   - Monitor loan payable amounts regularly
   - Check calculations if amounts seem incorrect
   - Contact admin for loan-related issues

3. **Notifications**:
   - Check notifications regularly
   - Mark important notifications as read
   - Respond to group chat messages promptly

---

## Support

For technical issues or questions:

1. **Check Backend Logs**: Review Spring Boot console output
2. **Browser DevTools**: Check Network tab and Console for errors
3. **API Documentation**: Visit `/swagger-ui.html` on backend for API docs
4. **Read Documentation**: Refer to README.md for setup and architecture

---

## Quick Reference

### Keyboard Shortcuts

- **Enter**: Submit forms (when in input field)
- **Esc**: Close dialogs/modals (if implemented)
- **Tab**: Navigate between form fields

### Important URLs

- **Frontend Dev**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **API Docs**: http://localhost:8080/swagger-ui.html

### Role Permissions Matrix

| Feature | ADMIN | MEMBER | ACCOUNTANT |
|---------|-------|--------|------------|
| User Management | ✅ | ❌ | ❌ |
| Create Chit Groups | ✅ | ❌ | ❌ |
| Manage Members | ✅ | ❌ | ❌ |
| Create Auctions | ✅ | ❌ | ❌ |
| Fund Administration | ✅ | ❌ | ❌ |
| View Dashboard | ✅ | ✅ | ✅ |
| My Memberships | ✅ | ✅ | ✅ |
| My Loans | ✅ | ✅ | ✅ |
| Record Payments | ✅ | ✅ | ✅ |
| View Ledger | ✅ | ✅ | ✅ |
| View Notifications | ✅ | ✅ | ✅ |
| Group Chat | ✅ | ✅ | ✅ |
| Group Loans | ✅ | ❌ | ✅ |
| Notification Config | ✅ | ❌ | ❌ |

---

**Last Updated**: 2024
**Version**: 1.0.0

