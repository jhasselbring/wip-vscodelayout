import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '@tb.p/vscode-layout'; // Import the new Layout
import Header from './components/Header.jsx';
import './App.css'

// Example placeholder components for routes
const HomePage = () => <div>Home Page Content (rendered by Outlet)</div>;
const AboutPage = () => <div>About Page Content (rendered by Outlet)</div>;

const layoutConfig = {
  components: {
    Header: Header
  },
  styles: {
    headerHeight: 56,
    footerHeight: 31,
    navWidth: 56,
    resizableHandleColor: '#333'
  },
};

const LayoutWithConfig = () => <Layout layoutConfig={layoutConfig} />;


const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutWithConfig />, // Layout component is rendered for this path and its children
    children: [
      {
        index: true,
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
