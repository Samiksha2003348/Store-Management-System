import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import SignUpPage from "./Pages/SignUpPage";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";
import OwnerDashboard from "./Pages/OwnerDashboard";
import ProtectedRoute from "./Pages/ProtectedRoute";

export let route=createBrowserRouter([
    {
        path:'/',
        element:<LoginPage/>
    },
     {
        path:'/signup',
        element:<SignUpPage/>
    },
     {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </ProtectedRoute>
    )
  },
  {
    path: '/user',
    element: (
      <ProtectedRoute allowedRoles={['user']}>
        <UserDashboard />
      </ProtectedRoute>
    )
  },
  {
    path: '/owner',
    element: (
      <ProtectedRoute allowedRoles={['owner']}>
        <OwnerDashboard />
      </ProtectedRoute>
    )
  }
])