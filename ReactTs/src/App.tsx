import { Route, Routes } from 'react-router'
import './App.css'

import SignUp from './components/SignUp'
import Home from './components/Home'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import RedirectIfAuthencicated from './components/RedirectIfAuthencicated'

function App() {
  

  return (
    <>
     <Routes>
      <Route
        element={
           <ProtectedRoute>
            <Home/>
          </ProtectedRoute> 
        }
        path='/home'
      />
      <Route
        element={
          <RedirectIfAuthencicated>
            <SignUp/>
          </RedirectIfAuthencicated>
        }
        path='/'
      />
      <Route
        element={
          <RedirectIfAuthencicated>
            <Login/>
          </RedirectIfAuthencicated>
        }
        path='/login'
      />
     </Routes>
     
    </>
  )
}

export default App
