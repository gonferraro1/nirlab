import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import Home from './pages/Home.jsx';
import ContactoPage from './pages/ContactoPage.jsx';
import Aplicaciones from './pages/Aplicaciones.jsx'; 
import ProductoNirlight from './pages/Producto-Nirlight.jsx';
import Seguridad from './pages/Seguridad.jsx';
import Medicina from './pages/Medicina.jsx';
import Cannabis from './pages/Cannabis.jsx';
import Reduccion from './pages/Reduccion.jsx';
import Soluciones from './pages/MedidaSoluciones.jsx';
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "contacto",
        element: <ContactoPage />,
      },
      {
        path: "producto",
        element: <ProductoNirlight />,
      },
      {
        path: "aplicaciones", 
        element: <Aplicaciones />,
      },
      {
        path: "seguridad", 
        element: <Seguridad />,
      },
      {
        path: "medicina", 
        element: <Medicina />,
      },
      {
        path: "cannabis", 
        element: <Cannabis />,
      },
      {
        path: "reduccion-de-danos", 
        element: <Reduccion />,
      },
      {
        path: "reduccion-de-danos", 
        element: <Reduccion />,
      },
      {
        path: "soluciones", 
        element: <Soluciones />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)