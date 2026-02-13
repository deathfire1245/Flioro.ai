
'use client';

import { ReactNode } from 'react';
import { FirebaseProvider } from './provider';
import { initializeFirebase } from './index';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const instances = initializeFirebase();
  return <FirebaseProvider value={instances}>{children}</FirebaseProvider>;
}
