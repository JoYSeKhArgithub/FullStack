import axios from 'axios';
import Cookies from 'js-cookie';
import { BASE_URL } from './constant';
import { refreshAccessToken } from './authHelper';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
 
});


axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = Cookies.get('accessToken');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log(error)
    const originalRequest = error.config;

    const responseStatus = error?.response?.status;
    const responseContentType = error?.response?.headers?.['content-type'];


    if (
      (responseStatus === 401 || responseStatus === 403) &&
      !originalRequest._retry &&
      Cookies.get('refreshToken')
    ) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }


    if (
      error.response &&
      responseContentType &&
      responseContentType.includes('text/html')
    ) {
      console.log(error)
      return Promise.reject({
        message: 'Unexpected server error (not JSON)',
        html: error.response.data,
        status: responseStatus,
      });
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
