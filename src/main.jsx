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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient()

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
    <QueryClientProvider client={queryClient} >
    <AuthProvider>
    <RouterProvider router={router} />
    </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)
