/* eslint-disable no-undef */
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts(
  'https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js'
);

import { firebaseConfig } from '../src/config';

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message ',
    payload
  );
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.image,
    actions: [
      { action: 'open_url', title: 'Open' },
      { action: 'dismiss', title: 'Dismiss' }
    ]
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close(); // Close the notification when clicked

  const action = event.action;
  let urlToOpen;

  console.log(event, 'event in notificationclick');
  // TODO: make domain dynamic

  const data = JSON.parse(event.notification.data);

  switch (action) {
    case 'open_url':
      urlToOpen = data.url || '/';
      break;
    case 'dismiss':
      urlToOpen = '';
      break;
    default:
      urlToOpen = 'https://erpz.in/';
      break;
  }

  if (urlToOpen) {
    event.waitUntil(
      self.clients.matchAll({ type: 'window' }).then((clientList) => {
        // Check if there's already a window with the target URL
        for (const client of clientList) {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        }
        // If no matching window, open a new one
        if (self.clients.openWindow) {
          return self.clients.openWindow(urlToOpen);
        }
      })
    );
  }

  // if (event.notification.actions[0].action === '/previousWash') {
  //   self.clients.openWindow(`http://localhost:3000/wash?scroll`);
  // } else {
  //   self.clients.openWindow(
  //     `https://erpz.in${event.notification.actions[0].action}`
  //   );
  // }
});
