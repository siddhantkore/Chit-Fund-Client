import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import PublicLayout from '@/components/layout/PublicLayout'
import ProtectedLayout from '@/components/layout/ProtectedLayout'
import { AdminOnly } from '@/components/auth/AdminOnly'
import LandingPage from '@/pages/LandingPage/LandingPage'
import LogIn from '@/pages/Auth/LogIn'
import SignUp from '@/pages/Auth/SignUp'
import Home from '@/pages/Home/Home'
import UserList from '@/pages/Users/UserList'
import UserForm from '@/pages/Users/UserForm'
import UserDetail from '@/pages/Users/UserDetail'
import ChitGroupList from '@/pages/ChitGroups/ChitGroupList'
import ChitGroupForm from '@/pages/ChitGroups/ChitGroupForm'
import ChitGroupDetail from '@/pages/ChitGroups/ChitGroupDetail'
import GroupMembers from '@/pages/ChitGroups/GroupMembers'
import MyMemberships from '@/pages/Memberships/MyMemberships'
import AuctionList from '@/pages/Auctions/AuctionList'
import AuctionForm from '@/pages/Auctions/AuctionForm'
import PaymentList from '@/pages/Payments/PaymentList'
import PaymentForm from '@/pages/Payments/PaymentForm'
import FundList from '@/pages/Funds/FundList'
import FundDetail from '@/pages/Funds/FundDetail'
import LoanList from '@/pages/Loans/LoanList'
import LoanDetail from '@/pages/Loans/LoanDetail'
import GroupLoans from '@/pages/Loans/GroupLoans'
import LedgerList from '@/pages/Ledger/LedgerList'
import LedgerDetail from '@/pages/Ledger/LedgerDetail'
import NotificationInbox from '@/pages/Notifications/NotificationInbox'
import NotificationConfigList from '@/pages/Notifications/NotificationConfigList'
import NotificationConfigForm from '@/pages/Notifications/NotificationConfigForm'
import GroupChat from '@/pages/Chat/GroupChat'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/register" element={<SignUp />} />
      </Route>

      <Route element={<ProtectedLayout />}>
        <Route path="/app" element={<Home />} />
        <Route
          path="/app/users"
          element={
            <AdminOnly>
              <UserList />
            </AdminOnly>
          }
        />
        <Route
          path="/app/users/new"
          element={
            <AdminOnly>
              <UserForm />
            </AdminOnly>
          }
        />
        <Route
          path="/app/users/:id"
          element={
            <AdminOnly>
              <UserDetail />
            </AdminOnly>
          }
        />
        <Route
          path="/app/users/:id/edit"
          element={
            <AdminOnly>
              <UserForm />
            </AdminOnly>
          }
        />
        <Route path="/app/chit-groups" element={<ChitGroupList />} />
        <Route path="/app/chit-groups/new" element={<ChitGroupForm />} />
        <Route path="/app/chit-groups/:id" element={<ChitGroupDetail />} />
        <Route path="/app/chit-groups/:id/edit" element={<ChitGroupForm />} />
        <Route path="/app/chit-groups/:groupId/members" element={<GroupMembers />} />
        <Route path="/app/memberships" element={<MyMemberships />} />
        <Route
          path="/app/auctions"
          element={
            <AdminOnly>
              <AuctionList />
            </AdminOnly>
          }
        />
        <Route
          path="/app/auctions/new"
          element={
            <AdminOnly>
              <AuctionForm />
            </AdminOnly>
          }
        />
        <Route path="/app/payments" element={<PaymentList />} />
        <Route path="/app/payments/new" element={<PaymentForm />} />
        <Route
          path="/app/funds"
          element={
            <AdminOnly>
              <FundList />
            </AdminOnly>
          }
        />
        <Route
          path="/app/funds/:id"
          element={
            <AdminOnly>
              <FundDetail />
            </AdminOnly>
          }
        />
        <Route path="/app/loans" element={<LoanList />} />
        <Route path="/app/loans/group" element={<GroupLoans />} />
        <Route path="/app/loans/:userId/:groupId" element={<LoanDetail />} />
        <Route path="/app/ledger" element={<LedgerList />} />
        <Route path="/app/ledger/:id" element={<LedgerDetail />} />
        <Route path="/app/notifications" element={<NotificationInbox />} />
        <Route
          path="/app/notifications/config"
          element={
            <AdminOnly>
              <NotificationConfigList />
            </AdminOnly>
          }
        />
        <Route
          path="/app/notifications/config/new"
          element={
            <AdminOnly>
              <NotificationConfigForm />
            </AdminOnly>
          }
        />
        <Route
          path="/app/notifications/config/:id/edit"
          element={
            <AdminOnly>
              <NotificationConfigForm />
            </AdminOnly>
          }
        />
        <Route path="/app/chat" element={<GroupChat />} />
        <Route path="/app/*" element={<Outlet />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes


