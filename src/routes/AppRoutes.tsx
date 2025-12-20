import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import PublicLayout from '@/components/layout/PublicLayout'
import ProtectedLayout from '@/components/layout/ProtectedLayout'
import LandingPage from '@/pages/LandingPage/LandingPage'
import LogIn from '@/pages/Auth/LogIn'
import SignUp from '@/pages/Auth/SignUp'
import Home from '@/pages/Home/Home'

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
        {/* Future nested authenticated routes go here */}
        <Route path="/app/*" element={<Outlet />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes


