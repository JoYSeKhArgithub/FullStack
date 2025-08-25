import React, { type JSX } from 'react'
import Cookies from 'js-cookie'
import { Navigate } from 'react-router'

const RedirectIfAuthencicated = ({children}:{children:JSX.Element}) => {

    const token = Cookies.get('accessToken')
    

    if(token){
        return <Navigate to='/home' replace/>
    }

  return children
}

export default RedirectIfAuthencicated