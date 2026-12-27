export const AUTH_SESSION_KEY = 'dra_nailin_demo_auth';

export interface DemoSession {
  user: string;
  loggedAt: string;
}

export function getSession(): DemoSession | null {
  try {
    const raw =
      sessionStorage.getItem(AUTH_SESSION_KEY) ?? localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    if (!parsed || typeof parsed.user !== 'string' || !parsed.user) return null;
    return {
      user: parsed.user,
      loggedAt: typeof parsed.loggedAt === 'string' ? parsed.loggedAt : '',
    };
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

export function setSession(user: string, remember: boolean): void {
  const payload = JSON.stringify({ user, loggedAt: new Date().toISOString() });
  try {
    // Clear the other store so only the chosen persistence holds the session
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(AUTH_SESSION_KEY, payload);
  } catch {
    // ignore storage errors
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export function getSafeNextUrl(fallback = '/admin'): string {
  const params = new URLSearchParams(window.location.search);
  const next = params.get('next') ?? '';
  if (next.startsWith('/') && !next.startsWith('//') && next !== '/login') {
    return next;
  }
  return fallback;
}
