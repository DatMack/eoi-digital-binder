import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Binder from './pages/Binder';
import NotFound from './pages/NotFound';
import EoiDetail from './pages/EoiDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'binder', element: <Binder /> },
      { path: 'eoi/:id', element: <EoiDetail /> },
      { path: 'eoi', element: <EoiDetail /> }, // default open to your uploaded EOI
      { path: '*', element: <NotFound /> },
    ],
  },
]);