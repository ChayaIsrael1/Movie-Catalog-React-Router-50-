import './App.css'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from './auth.jsx'


function Layout() {
  const {user, logout} = useAuth()
  return (
    <>
    <nav>
      <NavLink to = "/">Home</NavLink> | <NavLink to = "/movies">Movies</NavLink> | {user ? <button onClick={logout}>Logout</button> : <NavLink to = "/login">login</NavLink>}
    </nav>
    <Outlet />
    </>

  )
}

export default Layout
