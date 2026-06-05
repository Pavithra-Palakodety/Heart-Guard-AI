import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider } from './context/ThemeContext';
import { PredictionProvider } from './context/PredictionContext';
import { router } from './routes';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <PredictionProvider>
          <RouterProvider router={router} />
          <ToastContainer position="top-right" autoClose={3000} theme="light" />
        </PredictionProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
