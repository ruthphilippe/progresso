import { observable } from "@legendapp/state";

const today = new Date();

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const appState = observable({
  activeTab: "home",
  selectedCharacter: "paul",
  remainingSeconds: 30 * 60,
  viewingMonth: {
    year: today.getFullYear(),
    month: today.getMonth(),
  },
  usageDates: [formatDateKey(today)],
  settingsScreen: "main",
  notificationsEnabled: false,
  accountInfo: {
    name: "",
    phone: "",
    gender: "",
    email: "",
    language: "",
  },
});

export { formatDateKey };
