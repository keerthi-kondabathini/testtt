import { getMessaging, onBackgroundMessage } from 'firebase/messaging/sw';

const messaging = getMessaging();
onBackgroundMessage(messaging, (payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message ',
    payload
  );
  // Customize notification here
  const notificationTitle = payload?.data?.title;
  const notificationOptions = {
    body: payload?.data?.body,
    icon: payload?.data?.image
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
