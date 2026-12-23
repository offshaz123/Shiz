import { maybeSendWeeklyReport } from "./lib/weekly-report";
import { maybeSendPriceRiseReminder } from "./lib/price-rise";
import { checkDeliveries, sendDueDocsReminders, sendMissedOrderEmails } from "./lib/orders";
import { loadPriceChanges } from "./lib/prices";
import { runHackAlarm } from "./lib/tamper";
import { sendDueReviewRequests } from "./lib/admin-extra";
import { sendCheckoutLeadReminders, sendLaterBasketReminders } from "./lib/checkout-leads";

// Checks every 30 minutes whether it's time for the Monday report email
// (and the reminder before prices rise, document reminders, and whether
// dispatched parcels have been delivered).
const check = () => {
  maybeSendWeeklyReport().catch((err) => console.error("Weekly report failed", err));
  loadPriceChanges()
    .then(() => maybeSendPriceRiseReminder())
    .catch((err) => console.error("Price rise reminder failed", err));
  sendDueDocsReminders().catch((err) => console.error("Documents reminders failed", err));
  checkDeliveries().catch((err) => console.error("Checking deliveries failed", err));
  sendDueReviewRequests().catch((err) => console.error("Automatic review requests failed", err));
};
setTimeout(check, 2 * 60 * 1000).unref();
setInterval(check, 30 * 60 * 1000).unref();

// Order emails that never went out after a payment, checked more often so
// the customer isn't left waiting.
const missedEmails = () => {
  sendMissedOrderEmails().catch((err) => console.error("Sending missed order emails failed", err));
  sendCheckoutLeadReminders()
    .then(() => sendLaterBasketReminders())
    .catch((err) => console.error("Checkout leaver reminders failed", err));
};
setTimeout(missedEmails, 3 * 60 * 1000).unref();
setInterval(missedEmails, 5 * 60 * 1000).unref();

// The hack alarm (lib/tamper): unexpected files on the website, or Google
// shown something other than the shop.
const hackAlarm = () => runHackAlarm().catch((err) => console.error("Hack alarm check failed", err));
setTimeout(hackAlarm, 60 * 1000).unref();
setInterval(hackAlarm, 5 * 60 * 1000).unref();
