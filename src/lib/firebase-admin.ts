import admin from 'firebase-admin';
import type { App } from 'firebase-admin/app';

// Ensure the service account JSON is available as an environment variable
const serviceAccountJson = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;

if (!serviceAccountJson) {
  throw new Error(
    'The GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable is not set.'
  );
}

const serviceAccount = JSON.parse(serviceAccountJson);

/**
 * A singleton for the Firebase Admin App.
 *
 * This prevents re-initialization errors in Next.js hot-reloading environments.
 * @returns {App} The initialized Firebase Admin App.
 */
function getAdminApp(): App {
  // If the app is already initialized, return it.
  if (admin.apps.length > 0) {
    return admin.apps[0] as App;
  }

  // Otherwise, initialize the app and return it.
  return admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const adminApp = getAdminApp();
