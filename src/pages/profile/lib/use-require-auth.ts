import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { getToken, getStoredUser, AuthUser } from './auth-api';

// Every page under /profile/* calls this once. It's intentionally simple (checks that a
// token + cached user exist) rather than verifying the JWT itself - the API still
// rejects an expired/invalid token on the first real request and authedRequest() clears
// the stale session automatically when that happens.
export function useRequireAuth(): { user: AuthUser | null; ready: boolean } {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getToken();
    const stored = getStoredUser();
    if (!token || !stored || stored.accountType !== 'Customer') {
      navigate('/login');
      return;
    }
    setUser(stored);
    setReady(true);
  }, [navigate]);

  return { user, ready };
}
