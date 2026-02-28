import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import { Home, About, Contact, Quran, SurahDetail, Tafseer, Masbaha, Azkar } from '../pages';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'quran', element: <Quran /> },
      { path: 'quran/:id', element: <SurahDetail /> },
      { path: 'tafseer', element: <Tafseer /> },
      { path: 'masbaha', element: <Masbaha /> },
      { path: 'azkar', element: <Azkar /> },
    ],
  },
]);
