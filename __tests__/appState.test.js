import { appState, formatDateKey } from "../appState";

describe("appState", () => {
  afterEach(() => {
    appState.activeTab.set("home");
    appState.selectedCharacter.set("paul");
    appState.remainingSeconds.set(30 * 60);
    appState.viewingMonth.set({ year: 2026, month: 2 });
    appState.usageDates.set(["2026-03-23"]);
    appState.settingsScreen.set("main");
    appState.notificationsEnabled.set(false);
    appState.accountInfo.set({
      name: "",
      phone: "",
      gender: "",
      email: "",
      language: "",
    });
  });

  it("formats dates as yyyy-mm-dd", () => {
    expect(formatDateKey(new Date(2026, 2, 23))).toBe("2026-03-23");
  });

  it("stores and updates notification preference", () => {
    expect(appState.notificationsEnabled.get()).toBe(false);
    appState.notificationsEnabled.set(true);
    expect(appState.notificationsEnabled.get()).toBe(true);
  });

  it("stores account information in the Legend state store", () => {
    appState.accountInfo.name.set("Paul");
    appState.accountInfo.email.set("paul@example.com");

    expect(appState.accountInfo.get()).toEqual({
      name: "Paul",
      phone: "",
      gender: "",
      email: "paul@example.com",
      language: "",
    });
  });
});
