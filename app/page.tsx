'use client';

import { useAuth } from './contexts/AuthContext';
import CasinoInterface from './components/CasinoInterface';
import LoadingScreen from './components/LoadingScreen';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    // This will be handled by the AuthProvider redirect
    return <LoadingScreen />;
  }

  return <CasinoInterface />;
}