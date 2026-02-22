import React from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './Component/ProtectedRoute'
import MainLayout from './Layout/MainLayout'
import CreatePage from './pages/CreatePage'
import ReadPage from './pages/ReadPage'
import UpdatePage from './pages/UpdatePage';

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Dashboard />
          },
          { path: "create", element: <CreatePage /> },
          { path: "read", element: <ReadPage /> },
          { path: "update", element: <UpdatePage /> },

          
        ]
      },

      { path: "/", element: <Navigate to="/login" /> }
    ]
  }
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App