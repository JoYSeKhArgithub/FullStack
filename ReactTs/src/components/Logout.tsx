import { BASE_URL } from '../utils/constant'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router'
import axiosInstance from '../utils/axiosInstance'

const Logout = () => {
    const navigate = useNavigate()
    const logoutThis = async ()=>{
        try {
            const token = Cookies.get('accessToken')
            const response = await axiosInstance.post(`${BASE_URL}/api/v1/users/auth/logout`,{},{
                headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log(response.data.message)

        Cookies.remove('accessToken',{path: ''})
        Cookies.remove('refreshToken',{path: ''})

        navigate('/')
        } catch (error) {
            console.log('Logout failed: ',error)
        }
    }

  return (
    <div className='flex justify-center'>
        <button 
        className='rounded-4xl bg-slate-500 text-white px-9 cursor-pointer'
        onClick={logoutThis}
        >Logout </button>
    </div>
  )
}

export default Logout