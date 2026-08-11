import { Navigate, Route, Routes } from 'react-router-dom';

import LandingPage from './landing/LandingPage';
import SignInPage from './auth/SignInPage';
import SignUpPage from './auth/SignUpPage';
import ConsoleRoute from './routes/ConsoleRoute';
import { CONSOLE_ROUTE, SIGN_IN_ROUTE, SIGN_UP_ROUTE } from './lib/routes';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Authentication is a destination, not an overlay — the navbar's
          "Sign in" navigates here rather than opening a dialog. */}
      <Route path={SIGN_IN_ROUTE} element={<SignInPage />} />
      <Route path={SIGN_UP_ROUTE} element={<SignUpPage />} />

      {/* Reserved for the CloudEdge dashboard. Mounting the real console
          here replaces the placeholder without touching any landing CTA. */}
      <Route path={CONSOLE_ROUTE} element={<ConsoleRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
