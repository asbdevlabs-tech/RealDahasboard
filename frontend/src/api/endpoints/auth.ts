import { api } from '@/api/client';
import type { ApiResponse, LoginRequest, LoginResponse } from '@/types/api';

export async function login(req: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post<ApiResponse<LoginResponse>>('/auth/login', req);
  if (!data.success || !data.data) throw new Error(data.error?.message ?? 'Login failed');
  return data.data;
}

export async function logout(refreshToken: string) {
  await api.post('/auth/logout', { refreshToken });
}

export async function me() {
  const { data } = await api.get<ApiResponse<{ id: string; email: string; role: string }>>('/auth/me');
  return data.data;
}
