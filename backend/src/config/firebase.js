import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

let firebaseAuth = null
const projectId = process.env.FIREBASE_PROJECT_ID
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

if (projectId && clientEmail && privateKey) {
  const app = getApps()[0] || initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) })
  firebaseAuth = getAuth(app)
}

export function getFirebaseAuth() { return firebaseAuth }
export function firebaseEnabled() { return Boolean(firebaseAuth) }
