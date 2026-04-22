import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/1.home/Home.jsx'
import Langues from './pages/2.langues/Langues.jsx'
import France from './pages/3.france/France.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Home />,
    errorElement: <h1>404 not found</h1>
  },
  {
    path:'/Langues',
    element: <Langues />,
    errorElement: <h1>404 not found</h1>
  },
  {
    path:'/France',
    element: <France />,
    errorElement: <h1>404 not found</h1>
  }
]) 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)