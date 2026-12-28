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
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@lib/firebase';

export class NotAdminError extends Error {
  constructor() {
    super('Este usuario no tiene permisos de administración.');
    this.name = 'NotAdminError';
  }
}

export async function verifyAdminUser(user: User): Promise<boolean> {
  try {
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    return adminDoc.exists();
  } catch {
    return false;
  }
}

export async function loginAdmin(
  email: string,
  password: string,
  remember: boolean,
): Promise<User> {
  const persistence = remember ? browserLocalPersistence : browserSessionPersistence;
  await setPersistence(auth, persistence);
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const isAdmin = await verifyAdminUser(credential.user);
  if (!isAdmin) {
    await signOut(auth);
    throw new NotAdminError();
  }
  return credential.user;
}

export async function requestPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function logoutAdmin(): Promise<void> {
  await signOut(auth);
}

export function getSafeNextUrl(fallback = '/admin'): string {
  const params = new URLSearchParams(window.location.search);
  const next = params.get('next') ?? '';
  if (next.startsWith('/') && !next.startsWith('//') && next !== '/login') {
    return next;
  }
  return fallback;
}

export function redirectIfAuthenticatedAdmin(fallback = '/admin'): void {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    unsubscribe();
    if (!user) return;
    const isAdmin = await verifyAdminUser(user);
    if (isAdmin) {
      window.location.replace(getSafeNextUrl(fallback));
    } else {
      await signOut(auth);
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
