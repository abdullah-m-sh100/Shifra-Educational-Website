import React from 'react'
import { useRoutes } from 'react-router-dom'
import { routes } from './routes/router'
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const router = useRoutes(routes);

  return (
    <>
      <ScrollToTop />
      {router}
    </>
  );
}