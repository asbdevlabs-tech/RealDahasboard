import { api } from '@/api/client';
import type { ApiResponse } from '@/types/api';
import type {
  BolumDetayiDashboardDto,
  FireDashboardDto,
  ForecastDashboardDto,
  MemnuniyetDashboardDto,
  MrpDashboardDto,
  OperatorDashboardDto,
  PlanlamaciDashboardDto,
  SahaSefiDashboardDto,
  SatinalmaDashboardDto,
  YoneticiDashboardDto,
} from '@/types/dashboards';

async function fetchDashboard<T>(path: string, params?: Record<string, unknown>): Promise<T> {
  const { data } = await api.get<ApiResponse<T>>(path, { params });
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Dashboard request failed');
  }
  return data.data;
}

export function fetchYonetici(): Promise<YoneticiDashboardDto> {
  return fetchDashboard<YoneticiDashboardDto>('/dashboards/yonetici');
}

export function fetchForecast(): Promise<ForecastDashboardDto> {
  return fetchDashboard<ForecastDashboardDto>('/dashboards/forecast');
}

export function fetchPlanlamaci(): Promise<PlanlamaciDashboardDto> {
  return fetchDashboard<PlanlamaciDashboardDto>('/dashboards/planlamaci');
}

export function fetchSahaSefi(): Promise<SahaSefiDashboardDto> {
  return fetchDashboard<SahaSefiDashboardDto>('/dashboards/saha-sefi');
}

export function fetchOperator(): Promise<OperatorDashboardDto> {
  return fetchDashboard<OperatorDashboardDto>('/dashboards/operator');
}

export function fetchBolumDetayi(department: string): Promise<BolumDetayiDashboardDto> {
  return fetchDashboard<BolumDetayiDashboardDto>('/dashboards/bolum-detayi', { department });
}

export function fetchMrp(): Promise<MrpDashboardDto> {
  return fetchDashboard<MrpDashboardDto>('/dashboards/mrp');
}

export function fetchSatinalma(): Promise<SatinalmaDashboardDto> {
  return fetchDashboard<SatinalmaDashboardDto>('/dashboards/satinalma');
}

export function fetchFire(): Promise<FireDashboardDto> {
  return fetchDashboard<FireDashboardDto>('/dashboards/fire');
}

export function fetchMemnuniyet(): Promise<MemnuniyetDashboardDto> {
  return fetchDashboard<MemnuniyetDashboardDto>('/dashboards/memnuniyet');
}
