import { isFirebaseConfigured, type FirebaseConfig } from "./config";


export interface MockUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export function getFirebaseAuth() {
  return {
    currentUser: null as MockUser | null,
  };
}

export function getFirebaseDb() {
  return {};
}

export { isFirebaseConfigured, type FirebaseConfig };

