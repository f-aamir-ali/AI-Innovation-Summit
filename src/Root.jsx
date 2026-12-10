import { Suspense, lazy } from 'react';
import App from './App.jsx';

const Recap = lazy(() => import('./recap/Recap.jsx'));

export default function Root() {
  const isRecap = window.location.pathname.replace(/\/+$/, '') === '/recap';
  if (!isRecap) return <App />;
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f6f4ee' }} />}>
      <Recap />
    </Suspense>
  );
}
