import { lazy } from "react";
import { useRoutes } from "react-router-dom";
const DashboardLayout = lazy(() => import("../layout/DashboardLayout"));
const Statistic = lazy(() => import("../features/statistic/pages/Statistic"));
const Doctors = lazy(() => import("../features/doctor/pages/Doctors"));

export const AppRouter = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <Statistic /> },
        { path: "doctors", element: <Doctors /> },
      ],
    },
  ]);

  return routes;
};
