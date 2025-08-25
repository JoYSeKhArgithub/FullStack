// fetchUsers.ts
import { generateCallApi } from './generateCallApi';

const API_BASE_URL = 'http://localhost:3000';
const callApi = generateCallApi({ API_BASE_URL });

export async function fetchUsers(): Promise<{ id: string; name: string }[]> {
  const response = await callApi<{ users: { id: string; name: string }[] }>({
    requestFunction: (axiosInstance) => axiosInstance.get('/api/v1/users/auth/me'),
  });

  if (!response.error && response) {
    return response.data?.data?.fullname;
  } else {
    throw new Error(response.message || 'Failed to fetch users');
  }
}
