import React, { useEffect, useState } from 'react'
import Logout from './Logout'
import { fetchUsers } from '../utils/api';

const Home = () => {

    const [users, setUsers] = useState<{ id: string; name: string }[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, []);

    if (error) return <div>Error: {error}</div>;

   return (
    <>
    <div className='flex justify-center'>
      <button className='bg-slate-600 text-white rounded-3xl px-7  my-5 text-center'>Hello</button>
    </div>
    <div>
      <Logout/>
    </div>
    {console.log(users)}
    </>
  )
}

export default Home