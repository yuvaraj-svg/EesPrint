import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import UserDashboard from './pages/user/UserDashboard'
import NewRequest from './pages/user/NewRequest'
import MyRequests from './pages/user/MyRequests'
import AdminDashboard from './pages/admin/AdminDashboard'
import RequestDetail from './pages/admin/RequestDetail'
import AdminHistory from './pages/admin/AdminHistory'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/new-request" element={<NewRequest />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/request/:id" element={<RequestDetail />} />
        <Route path="/admin/history" element={<AdminHistory />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App