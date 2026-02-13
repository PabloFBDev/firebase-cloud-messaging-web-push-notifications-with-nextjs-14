import { getApp, getApps, initializeApp } from "firebase/app";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

// Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_FhUhY2IQ8FrI6HialeZulpyUBxR9rAU",
  authDomain: "fcm-demo-94891.firebaseapp.com",
  projectId: "fcm-demo-94891",
  storageBucket: "fcm-demo-94891.firebasestorage.app",
  messagingSenderId: "411436335882",
  appId: "1:411436335882:web:d075a507a79bdcc269f0f3",
  measurementId: "G-L0SN431YH9",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

const messaging = async () => {
  const supported = await isSupported();
  return supported ? getMessaging(app) : null;
};

export const fetchToken = async () => {
  try {
    const fcmMessaging = await messaging();
    if (fcmMessaging) {
      const token = await getToken(fcmMessaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_FCM_VAPID_KEY,
      });

      // Check in db if token exists
      // If not, save it

      return token;
    }
    return null;
  } catch (err) {
    console.error("An error occurred while fetching the token:", err);
    return null;
  }
};

export { app, messaging };
