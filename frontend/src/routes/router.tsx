import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import AppShell from '@/components/layout/AppShell';
import Login from '@/pages/auth/Login';
import Yonetici from '@/pages/dashboards/Yonetici';
import Forecast from '@/pages/dashboards/Forecast';
import Planlamaci from '@/pages/dashboards/Planlamaci';
import SahaSefi from '@/pages/dashboards/SahaSefi';
import Operator from '@/pages/dashboards/Operator';
import BolumDetayi from '@/pages/dashboards/BolumDetayi';
import Mrp from '@/pages/dashboards/Mrp';
import Satinalma from '@/pages/dashboards/Satinalma';
import Fire from '@/pages/dashboards/Fire';
import Memnuniyet from '@/pages/dashboards/Memnuniyet';
import Placeholder from '@/pages/Placeholder';
import Kullanicilar from '@/pages/sistem/Kullanicilar';
import Yetkilendirme from '@/pages/sistem/Yetkilendirme';
import Audit from '@/pages/sistem/Audit';
import Ayarlar from '@/pages/sistem/Ayarlar';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/', element: <Navigate to="/yonetici" replace /> },
          { path: '/yonetici', element: <Yonetici /> },
          { path: '/forecast', element: <Forecast /> },
          { path: '/planlamaci', element: <Planlamaci /> },
          { path: '/saha-sefi', element: <SahaSefi /> },
          { path: '/operator', element: <Operator /> },
          { path: '/bolum-detayi', element: <BolumDetayi /> },
          { path: '/mrp', element: <Mrp /> },
          { path: '/satinalma', element: <Satinalma /> },
          { path: '/fire', element: <Fire /> },
          { path: '/memnuniyet', element: <Memnuniyet /> },
          { path: '/kullanicilar', element: <Kullanicilar /> },
          { path: '/yetkilendirme', element: <Yetkilendirme /> },
          { path: '/audit', element: <Audit /> },
          { path: '/ayarlar', element: <Ayarlar /> },
          { path: '*', element: <Navigate to="/yonetici" replace /> },
        ],
      },
    ],
  },
]);
