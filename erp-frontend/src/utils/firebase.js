import { initializeApp } from 'firebase/app';
import { getMessaging, getToken } from 'firebase/messaging';
import { firebaseConfig, vapidKey } from 'src/config';

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const generateToken = async () => {
  const permission = await Notification.requestPermission();
  console.log(permission);
  if (permission === 'granted') {
    try {
      const token = await getToken(messaging, { vapidKey: vapidKey });
      console.log('FCM Token:', token);
      return token;
    } catch (error) {
      console.log('Error getting FCM token:', error);
    }
  } else {
    console.log('Notification permission not granted');
  }
};
