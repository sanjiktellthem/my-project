import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from '../pages/Home';
import Catalog from '../pages/Catalog';
import BookDetails from '../pages/BookDetails';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <Catalog /> },
      { path: 'book/:id', element: <BookDetails /> },
      { path: 'login', element: <Login /> },
      { path: '*', element: <NotFound /> }
    ]
  }
]);
