import { getAuth, DecodedIdToken } from 'firebase-admin/auth';
import { NextRequest } from 'next/server';
import { adminApp } from '@/lib/firebase-admin';

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthError';
  }
}

/**
 * Verifies the Firebase ID token from the Authorization header.
 *
 * @param {NextRequest} request - The incoming Next.js request.
 * @returns {Promise<DecodedIdToken>} The decoded user token.
 * @throws {AuthError} Throws a custom AuthError if the token is missing or invalid.
 */
export async function getVerifiedUser(
  request: NextRequest
): Promise<DecodedIdToken> {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AuthError('Missing or invalid Authorization header.');
  }

  const token = authHeader.split('Bearer ')[1];
  if (!token) {
    throw new AuthError('Bearer token is missing.');
  }

  try {
    const decodedToken = await getAuth(adminApp).verifyIdToken(token);
    return decodedToken;
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    throw new AuthError('Invalid token.');
  }
}
