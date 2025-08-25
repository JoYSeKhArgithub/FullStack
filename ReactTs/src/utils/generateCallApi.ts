import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { refreshAccessToken } from './authHelper';

interface CallApiParams {
  requestFunction: (instance: AxiosInstance) => Promise<AxiosResponse<unknown>>;
  successCode?: number;
  callRefreshTokenOnAuthError?: boolean;
  authErrorCode?: number;
}

interface ApiResponse<T = unknown> {
  error: boolean;
  data?: T;
  message?: string;
  status?: number;
  html?: string;
}

export const generateCallApi = ({ API_BASE_URL }: { API_BASE_URL: string }) => {
  return async <T = unknown>({
    requestFunction,
    successCode = 200,
    callRefreshTokenOnAuthError = true,
    authErrorCode = 401,
  }: CallApiParams): Promise<ApiResponse<T>> => {
    const accessToken = Cookies.get('accessToken');
    console.log(accessToken)

    const instance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    });

    try {
      const response = await requestFunction(instance);
      console.log(response)
      return {
        error: false,
        data: response.data as T,
        status: response.status,
      };
    } catch (error: unknown) {
        console.log(error)
    
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        error.response !== undefined
      ) {
        const axiosError = error as {
          response: {
            status?: number;
            headers?: Record<string, string>;
            data?: any;
          };
          message?: string;
          responseData?: any;
        };

        const status = axiosError.response.status;
        const contentType = axiosError.response.headers?.['content-type'];
        console.log(status)
        if (
          (status === 401 || status ===403)  &&
          callRefreshTokenOnAuthError &&
          Cookies.get('refreshToken')
        ) {
          try {
            console.log(callRefreshTokenOnAuthError);
            
            const newAccessToken = await refreshAccessToken();
            console.log(newAccessToken)
            Cookies.set('accessToken', newAccessToken,{secure: true,sameSite: 'Strict', expires: 1/24/60, });

            return generateCallApi({ API_BASE_URL })({
              requestFunction,
              successCode,
              callRefreshTokenOnAuthError: false,
              authErrorCode,
            });
          } catch {
            Cookies.remove('accessToken');
            Cookies.remove('refreshToken');
            window.location.href = '/login';

            return {
              error: true,
              message: 'Session expired. Redirecting to login.',
              status,
            };
          }
        }

        if (contentType?.includes('text/html')) {
          return {
            error: true,
            html: axiosError.response.data,
            message: 'Server returned HTML instead of JSON',
            status,
          };
        }

        return {
          error: true,
          message:
            axiosError.response.data?.message || axiosError.message || 'API call failed',
          data: axiosError.response.data,
          status,
        };
      } else {
        return {
          error: true,
          message: typeof error === 'string' ? error : 'Unknown error occurred',
        };
      }
    }
  };
};
