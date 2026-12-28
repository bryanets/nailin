import {
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { clearIndexedDbPersistence, doc, getDoc, terminate } from 'firebase/firestore';
import { auth, db } from '@lib/firebase';

export class NotAdminError extends Error {
  constructor() {
    super('Este usuario no tiene permisos de administración.');
    this.name = 'NotAdminError';
  }
}

const ADMIN_CHECK_CACHE_KEY = 'dra_nailin_admin_uid';
const verifiedUidPromises = new Map<string, Promise<boolean>>();

const readCachedAdminUid = (): string | null => {
  try {
    return sessionStorage.getItem(ADMIN_CHECK_CACHE_KEY);
  } catch {
    return null;
  }
};

const writeCachedAdminUid = (uid: string | null): void => {
  try {
    if (uid) {
      sessionStorage.setItem(ADMIN_CHECK_CACHE_KEY, uid);
    } else {
      sessionStorage.removeItem(ADMIN_CHECK_CACHE_KEY);
    }
  } catch {
    // ignore storage errors
  }
};

export async function verifyAdminUser(user: User, forceRefresh = false): Promise<boolean> {
  if (!forceRefresh && readCachedAdminUid() === user.uid) {
    return true;
  }
  const inFlight = !forceRefresh ? verifiedUidPromises.get(user.uid) : undefined;
  if (inFlight) return inFlight;

  const checkPromise = getDoc(doc(db, 'admins', user.uid))
    .then((adminDoc) => {
      const exists = adminDoc.exists();
      if (exists) {
        writeCachedAdminUid(user.uid);
      } else {
        writeCachedAdminUid(null);
      }
      return exists;
    })
    .catch(() => {
      writeCachedAdminUid(null);
      return false;
    })
    .finally(() => {
      verifiedUidPromises.delete(user.uid);
    });

  verifiedUidPromises.set(user.uid, checkPromise);
  return checkPromise;
}

export async function loginAdmin(
  email: string,
  password: string,
  remember: boolean,
): Promise<User> {
  const persistence = remember ? browserLocalPersistence : browserSessionPersistence;
  await setPersistence(auth, persistence);
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const isAdmin = await verifyAdminUser(credential.user, true);
  if (!isAdmin) {
    writeCachedAdminUid(null);
    await signOut(auth);
    throw new NotAdminError();
  }
  return credential.user;
}

export async function requestPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function logoutAdmin(): Promise<void> {
  writeCachedAdminUid(null);
  verifiedUidPromises.clear();
  await signOut(auth);
  try {
    await terminate(db);
    await clearIndexedDbPersistence(db);
  } catch {
    // ignore if another tab holds the persistence lock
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

export function redirectIfAuthenticatedAdmin(
  fallback = '/admin',
  onUnauthenticated?: () => void,
  onRedirecting?: () => void,
): void {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    unsubscribe();
    if (!user) {
      onUnauthenticated?.();
      return;
    }
    const isAdmin = await verifyAdminUser(user);
    if (isAdmin) {
      onRedirecting?.();
      window.location.replace(getSafeNextUrl(fallback));
    } else {
      await signOut(auth);
      onUnauthenticated?.();
    }
  });
}

export function requireAdminAuth(): void {
  document.documentElement.style.visibility = 'hidden';
  const redirectToLogin = () => {
    const next = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.replace('/login?next=' + next);
  };

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      redirectToLogin();
      return;
    }
    const isAdmin = await verifyAdminUser(user);
    if (!isAdmin) {
      await signOut(auth);
      redirectToLogin();
      return;
    }
    document.documentElement.style.visibility = 'visible';
  });
}
