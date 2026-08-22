"use strict";
//1.modiul class888888888888888888888888888888888888888888888888888888888888888//
// const fullname:string="mizu";
// console.log(fullname)
function renderNotification(notification) {
    if (notification.type === "like") {
        return `${notification.fromUser} liked your post`;
    }
    if (notification.actionUrl) {
        return `System: ${notification.message} (Tap to view)`;
    }
    return `System: ${notification.message}`;
}
console.log(renderNotification({ type: "like", fromUser: "Aisha" }));
console.log(renderNotification({ type: "system", message: "Maintenance complete." }));
console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }));
