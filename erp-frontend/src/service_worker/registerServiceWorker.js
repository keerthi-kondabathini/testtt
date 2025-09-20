export default function registerServiceWorker() {
  if ("serviceWorker" in navigator && "PushManager" in window) {
    console.log("Service Worker and Push are supported");

    navigator.serviceWorker
      .register("./firebase-messaging-sw.js")
      .then(function (swReg) {
        console.log("Service Worker is registered", swReg);

        // Perform additional actions with the registered service worker
        initializeUI(swReg);
      })
      .catch(function (error) {
        console.error("Service Worker Error", error);
      });
  } else {
    console.warn("Push messaging is not supported");
    // Update the UI to indicate that push is not supported
    updateBtn(false);
  }
}
function initializeUI(swRegistration) {
  const pushButton = document.querySelector(".push-button");
  let isSubscribed = false;

  function subscribeUser() {
    // Placeholder implementation for subscribing the user
    console.log("Subscribing the user...");
  }

  function updateSubscriptionOnServer(subscription) {
    console.log(subscription, "service worker subs");
    // Placeholder implementation for updating subscription on the server
    console.log("Updating subscription on the server...");
  }

  pushButton.addEventListener("click", function () {
    pushButton.disabled = true;

    if (isSubscribed) {
      // TODO: Unsubscribe user
    } else {
      subscribeUser();
    }
  });

  // Set the initial subscription value
  swRegistration.pushManager.getSubscription().then(function (subscription) {
    isSubscribed = !(subscription === null);

    updateSubscriptionOnServer(subscription);

    if (isSubscribed) {
      console.log("User IS subscribed.");
    } else {
      console.log("User is NOT subscribed.");
    }

    updateBtn(isSubscribed);
  });
}
function updateBtn(isSubscribed) {
  const pushButton = document.querySelector(".push-button");

  if (Notification.permission === "denied") {
    pushButton.textContent = "Push Messaging Blocked";
    pushButton.disabled = true;
    // Update subscription status on the server if needed
    return;
  }

  if (isSubscribed) {
    pushButton.textContent = "Disable Push Messaging";
  } else {
    pushButton.textContent = "Enable Push Messaging";
  }

  pushButton.disabled = false;
}