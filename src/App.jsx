import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './features/backoffice/auth/ui/pages/LoginPage'
import AuthLayout from './features/backoffice/auth/ui/components/AuthLayout'
import { AppLayout } from './components/layout/index'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" replace />} />

        {/* User Authentication Routes */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="login" replace />} />
          <Route path="login" element={<LoginPage />} />
        </Route>

        {/* Backoffice Routes */}
        <Route path="/backoffice" element={<AuthLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AppLayout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
