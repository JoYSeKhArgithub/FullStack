import Cookies from 'js-cookie';
import { BASE_URL } from './constant';
import axiosInstance from './axiosInstance';
import axios from 'axios';

export const refreshAccessToken = async () => {
  const refreshToken = Cookies.get('refreshToken');
console.log('inside---->',refreshToken)
  if (!refreshToken) throw new Error('Refresh token not available');

  const response = await axios.post(`${BASE_URL}/api/v1/users/auth/refreshToken`, {
    refreshToken,
  });

  console.log(`This is response of refreshAccessToken----->`,response)

  const { accessToken, refreshToken: newRefreshToken } = response.data.data;


  Cookies.set('accessToken', accessToken, {
    expires: 1/24/60, 
    secure: true,
    sameSite: 'Strict',
  });

  Cookies.set('refreshToken', newRefreshToken, {
    expires: 2/24/60,
    secure: true,
    sameSite: 'Strict',
  });

  return accessToken;
};
