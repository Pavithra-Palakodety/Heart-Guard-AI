import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import HomePage from '../pages/HomePage';
import FeaturesPage from '../pages/FeaturesPage';
import PredictionPage from '../pages/PredictionPage';
import AnalysisPage from '../pages/AnalysisPage';
import ResultsPage from '../pages/ResultsPage';
import ReportPage from '../pages/ReportPage';
import ContactPage from '../pages/ContactPage';
import DashboardPage from '../pages/DashboardPage';
import DashboardChartsPage from '../pages/DashboardChartsPage';
import DashboardModelsPage from '../pages/DashboardModelsPage';
import DashboardReportsPage from '../pages/DashboardReportsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'prediction', element: <PredictionPage /> },
      { path: 'analysis', element: <AnalysisPage /> },
      { path: 'results', element: <ResultsPage /> },
      { path: 'report', element: <ReportPage /> },
      { path: 'contact', element: <ContactPage /> },
      {
        path: 'dashboard',
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'charts', element: <DashboardChartsPage /> },
          { path: 'models', element: <DashboardModelsPage /> },
          { path: 'reports', element: <DashboardReportsPage /> },
        ],
      },
    ],
  },
]);
