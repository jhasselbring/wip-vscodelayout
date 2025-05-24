import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout.jsx'; // Import the new Layout
import './App.css'

// Example placeholder components for routes
const HomePage = () => <div>Home Page Content (rendered by Outlet)</div>;
const AboutPage = () => <div>About Page Content (rendered by Outlet)</div>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // This will be the default child route for "/"
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      // Add other routes that should use this layout here
    ],
  },
  // You can add other top-level routes here that don't use the Layout
  // e.g., { path: "/login", element: <LoginPage /> }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
