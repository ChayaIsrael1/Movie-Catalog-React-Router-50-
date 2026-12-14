import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './Layout.jsx'
import Movies from './Movies.jsx'
import Movie from './Movie.jsx'
import ErrorPage from './ErrorPage.jsx'
import Home from './Home.jsx'
import Login from './Login.jsx'
import PublicOnlyRoute from './PublicOnlyRoute.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import { AuthProvider } from './auth.jsx';


const router = createBrowserRouter([
  {
    path:"/",
    element: <Layout/>,
    children: [
      { index: true, element: <Home/> },
      { element:<ProtectedRoute/>, children:[{ path:"movies", element: <Movies/> },{ path:"movies/:id", element: <Movie/> }]},
      { element:<PublicOnlyRoute/>, children:[{ path:"login", element: <Login/> }]},
      { path:"*", element: <ErrorPage/> }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
