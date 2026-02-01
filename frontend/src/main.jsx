import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login.jsx'
import { VerifyPage } from './pages/VerifyPage.jsx'
import Testing from './pages/Testing.jsx'
import AppProvider from './context/AppContext.jsx'
import Homes from './pages/Home.jsx'
import Profile from './pages/Profile.jsx'

const router = createBrowserRouter([
  {
    path: "/", 
    element: <App />, 
    children: [
      { path: "/", element: <Homes /> },
      { path: "/login", element: <Login /> },
      { path: "/verify", element: <VerifyPage /> },
      { path: "/chat", element: <Homes /> }, // Or ChatPage if you have one
      { path: "/t", element: <Testing /> },
      {path: "/profile", element: <Profile/>}
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>
)