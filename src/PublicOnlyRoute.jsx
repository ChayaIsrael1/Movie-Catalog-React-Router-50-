import { Outlet, useLocation, Navigate } from 'react-router-dom'
import {useAuth} from './auth.jsx' 

function PublicOnlyRoute (){
    const {user} = useAuth()
    const location = useLocation()
    const from = location.state?.from?.pathname || '/movies';
    if (user ) 
        return <Navigate to = {from} replace/>;
    return(
        <Outlet/>
    )
}

export default PublicOnlyRoute