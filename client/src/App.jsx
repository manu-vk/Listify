
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import AuthLayout from './layouts/AuthLayout'
import Dashboard from './pages/Dashboard'
import DashboardLayout from './layouts/DashboardLayout'
import TodoList from './pages/TodoList'
import { AppProvider } from './context/AppContext'
import NotFound from './pages/NotFound'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>

          <Route element={<AuthLayout />}>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/todo-list" element={<TodoList />} />
          </Route>
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
