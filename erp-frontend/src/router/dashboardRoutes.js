import { Suspense, lazy } from 'react';
import { Navigate } from 'react-router-dom';

import SuspenseLoader from 'src/components/SuspenseLoader';

const Loader = (Component) => (props) =>
  (
    <Suspense fallback={<SuspenseLoader />}>
      <Component {...props} />
    </Suspense>
  );

// Dashboards

// const HealthcareDoctor = Loader(
//   lazy(() => import('src/content/dashboards/Healthcare'))
// );
// const HealthcareHospital = Loader(
//   lazy(() => import('src/content/dashboards/Healthcare/HospitalView'))
// );
// const Helpdesk = Loader(lazy(() => import('src/content/dashboards/Helpdesk')));
// const OverView = Loader(lazy(() => import('src/content/dashboards/overview')));

const dashboardsRoutes = [
  {
    path: '/',
    element: <Navigate to={'/dashboard'} replace />
  },
  {
    path: '/dashboard',
    element: <h1>hiahakh</h1>
  }
];

export default dashboardsRoutes;
