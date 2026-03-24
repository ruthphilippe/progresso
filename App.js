import React, { useEffect } from "react";
import { Image, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { Inter_400Regular } from "@expo-google-fonts/inter";
import { Poppins_800ExtraBold } from "@expo-google-fonts/poppins";
import { observer } from "@legendapp/state/react";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import { appState, formatDateKey } from "./appState";
import { buildCalendarDays } from "./calendarUtils";

const PaulIllustration = require("./image 15.png");
const PetraIllustration = require("./image 16.png");
const AnthonyIllustration = require("./image 18.png");
const JuliaIllustration = require("./Julia pic.png");
const PaulTimerIllustration = require("./image 19.png");
const PetraTimerIllustration = require("./image 20.png");
const AnthonyTimerIllustration = require("./image 21.png");
const JuliaTimerIllustration = require("./image 22.png");

const monthLabels = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const weekdayLabels = ["Dom", "Lun", "Mar", "Mier", "Jue", "Vier", "Sab"];

const characters = {
  paul: {
    task: "Help Paul get to work by\nkeeping the timer",
    minutesLabel: "30min",
    durationSeconds: 30 * 60,
    homeImage: PaulIllustration,
    timerImage: PaulTimerIllustration,
    timerTitle: "Help Paul get to work by\nkeeping the timer",
  },
  petra: {
    task: "Help Petra read a whole\nnewspaper for a school assignment",
    minutesLabel: "60min",
    durationSeconds: 60 * 60,
    homeImage: PetraIllustration,
    timerImage: PetraTimerIllustration,
    timerTitle: "Help Petra read a whole\nnewspaper for a school assignment",
  },
  anthony: {
    task: "Help Anthony finish a marathon",
    minutesLabel: "90min",
    durationSeconds: 90 * 60,
    homeImage: AnthonyIllustration,
    timerImage: AnthonyTimerIllustration,
    timerTitle: "Help Anthony finish a marathon",
  },
  julia: {
    task: "Help Julia go to the park with her\npuppy, Chichi",
    minutesLabel: "120min",
    durationSeconds: 120 * 60,
    homeImage: JuliaIllustration,
    timerImage: JuliaTimerIllustration,
    timerTitle: "Help Julia go to the park with her\npuppy, Chichi",
  },
};

const homeOrder = ["paul", "petra", "anthony", "julia"];
const homeIllustrationStyles = {
  paul: {
    width: 205,
    height: 315,
  },
  petra: {
    width: 210,
    height: 315,
  },
  anthony: {
    width: 220,
    height: 325,
  },
  julia: {
    width: 225,
    height: 320,
  },
};

function HomeIcon({ active = false }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
        stroke={active ? "#111111" : "#1F1F1F"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9 22V12H15V22"
        stroke={active ? "#111111" : "#1F1F1F"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CalendarIcon({ active = false }) {
  const stroke = active ? "#111111" : "#1F1F1F";
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 2V6" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M8 2V6" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M3 10H21" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function SettingsIcon({ active = false }) {
  const stroke = active ? "#111111" : "#1F1F1F";
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <G clipPath="url(#settingsClip)">
        <Path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </G>
      <Defs>
        <ClipPath id="settingsClip">
          <Rect width={24} height={24} fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

function ArrowRightIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12H19" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M12 5L19 12L12 19" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function ArrowLeftIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M12 19L5 12L12 5" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function PauseIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M10 4H6V20H10V4Z" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M18 4H14V20H18V4Z" stroke="#111111" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function BottomNav({ activeTab, onHomePress, onCalendarPress, onSettingsPress }) {
  return (
    <View style={styles.navBar}>
      <Pressable style={styles.navItem} onPress={onHomePress}>
        <HomeIcon active={activeTab === "home"} />
      </Pressable>
      <Pressable style={styles.navItem} onPress={onCalendarPress}>
        <CalendarIcon active={activeTab === "calendar"} />
      </Pressable>
      <Pressable style={styles.navItem} onPress={onSettingsPress}>
        <SettingsIcon active={activeTab === "settings"} />
      </Pressable>
    </View>
  );
}

function HomeScreen({ characterKey, onStart, onNext, onBack, onHomePress, onCalendarPress, onSettingsPress }) {
  const character = characters[characterKey];

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.description}>{character.task}</Text>
        <Text style={styles.durationLabel}>{character.minutesLabel}</Text>

        <View style={styles.characterStage}>
          <View style={styles.arrowSlot}>
            {onBack ? (
              <Pressable hitSlop={12} onPress={onBack}>
                <ArrowLeftIcon />
              </Pressable>
            ) : null}
          </View>

          <Image source={character.homeImage} style={homeIllustrationStyles[characterKey]} resizeMode="contain" />

          <View style={styles.arrowSlot}>
            {onNext ? (
              <Pressable hitSlop={12} onPress={onNext}>
                <ArrowRightIcon />
              </Pressable>
            ) : null}
          </View>
        </View>

        <Pressable style={styles.startButton} onPress={onStart}>
          <Text style={styles.startLabel}>start</Text>
        </Pressable>
      </View>

      <BottomNav activeTab="home" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

function TimerScreen({ characterKey, remainingSeconds, onStop, onHomePress, onCalendarPress, onSettingsPress }) {
  const character = characters[characterKey];

  return (
    <View style={styles.screen}>
      <View style={styles.timerContent}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.timerDescription}>{character.timerTitle}</Text>
        <Text style={styles.timerCount}>{formatTime(remainingSeconds)}</Text>
        <Image
          source={character.timerImage}
          style={[styles.timerIllustration, characterKey === "julia" ? styles.juliaTimerIllustration : null]}
          resizeMode="contain"
        />

        <Pressable style={styles.stopButton} onPress={onStop}>
          <Text style={styles.stopLabel}>Stop</Text>
          <PauseIcon />
        </Pressable>
      </View>

      <BottomNav activeTab="home" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

function CalendarScreen({ viewingMonth, usageDates, today, onPreviousMonth, onNextMonth, onHomePress, onCalendarPress, onSettingsPress }) {
  const year = viewingMonth.getFullYear();
  const month = viewingMonth.getMonth();
  const days = buildCalendarDays(year, month);

  return (
    <View style={styles.screen}>
      <View style={styles.calendarContent}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.calendarTitle}>Calendar</Text>

        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <Pressable hitSlop={12} onPress={onPreviousMonth}>
              <ArrowLeftIcon />
            </Pressable>
            <Text style={styles.calendarMonthLabel}>{`${monthLabels[month]} ${year}`}</Text>
            <Pressable hitSlop={12} onPress={onNextMonth}>
              <ArrowRightIcon />
            </Pressable>
          </View>

          <View style={styles.weekdayRow}>
            {weekdayLabels.map((label) => (
              <Text key={label} style={styles.weekdayLabel}>
                {label}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {days.map((day, index) => {
              if (!day) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const cellDate = new Date(year, month, day);
              const isToday =
                cellDate.getFullYear() === today.getFullYear() &&
                cellDate.getMonth() === today.getMonth() &&
                cellDate.getDate() === today.getDate();
              const hasUsage = usageDates.has(formatDateKey(cellDate));

              return (
                <View key={`${year}-${month}-${day}`} style={styles.dayCell}>
                  <View style={[styles.dayCircle, isToday ? styles.todayCircle : null]}>
                    <Text style={[styles.dayLabel, isToday ? styles.todayLabel : null]}>{day}</Text>
                  </View>
                  {hasUsage ? <View style={[styles.usageDot, isToday ? styles.usageDotOnDark : null]} /> : null}
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <BottomNav activeTab="calendar" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

function SettingsScreen({
  onHomePress,
  onCalendarPress,
  onSettingsPress,
  onOpenAccountInformation,
  onOpenNotifications,
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.settingsContent}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.settingsTitle}>Settings</Text>

        <View style={styles.settingsSection}>
          <Text style={styles.settingsSectionTitle}>General</Text>

          <View style={styles.settingsList}>
            <Pressable onPress={onOpenAccountInformation}>
              <Text style={styles.settingsRow}>Account information</Text>
            </Pressable>
            <View style={styles.settingsDivider} />
            <Pressable onPress={onOpenNotifications}>
              <Text style={styles.settingsRow}>Notifications and sound</Text>
            </Pressable>
            <View style={styles.settingsDivider} />
            <Text style={styles.settingsRow}>Report a problem</Text>
            <View style={styles.settingsDivider} />
            <Text style={styles.settingsRow}>Terms and conditions</Text>
            <View style={styles.settingsDivider} />
            <Text style={styles.settingsDelete}>Delete account</Text>
            <View style={styles.settingsDivider} />
          </View>
        </View>

        <Pressable style={styles.logoutButton}>
          <Text style={styles.logoutLabel}>Log out</Text>
        </Pressable>
      </View>

      <BottomNav activeTab="settings" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

function AccountInformationScreen({
  accountInfo,
  onChangeAccountInfo,
  onBack,
  onHomePress,
  onCalendarPress,
  onSettingsPress,
}) {
  const rows = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone number" },
    { key: "gender", label: "Gender" },
    { key: "email", label: "Email" },
    { key: "language", label: "Language" },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.settingsContent}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.settingsTitle}>Settings</Text>

        <View style={styles.settingsPageBlock}>
          <Pressable style={styles.settingsBackButton} onPress={onBack}>
            <ArrowLeftIcon />
          </Pressable>
          <Text style={styles.accountPageTitle}>Account information</Text>

          <View style={styles.accountList}>
            {rows.map((row) => (
              <View key={row.key}>
                <TextInput
                  value={accountInfo[row.key]}
                  onChangeText={(value) => onChangeAccountInfo(row.key, value)}
                  placeholder={row.label}
                  placeholderTextColor="#111111"
                  style={styles.accountInput}
                />
                <View style={styles.settingsDivider} />
              </View>
            ))}
          </View>
        </View>
      </View>

      <BottomNav activeTab="settings" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

function NotificationsScreen({
  notificationsEnabled,
  onToggleNotifications,
  onBack,
  onHomePress,
  onCalendarPress,
  onSettingsPress,
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.settingsContent}>
        <Text style={styles.logo}>progresso</Text>
        <Text style={styles.settingsTitle}>Settings</Text>

        <View style={styles.settingsPageBlock}>
          <Pressable style={styles.settingsBackButton} onPress={onBack}>
            <ArrowLeftIcon />
          </Pressable>
          <Text style={styles.accountPageTitle}>Notifications and sound</Text>
          <Text style={styles.notificationsCopy}>
            Choose whether Progresso can send you reminders so you remember to focus on your tasks.
          </Text>

          <Pressable style={styles.notificationsCard} onPress={onToggleNotifications}>
            <View>
              <Text style={styles.notificationsTitle}>Allow notifications</Text>
              <Text style={styles.notificationsStatus}>
                {notificationsEnabled ? "Enabled" : "Disabled"}
              </Text>
            </View>
            <View style={[styles.notificationToggle, notificationsEnabled ? styles.notificationToggleOn : null]}>
              <View
                style={[
                  styles.notificationKnob,
                  notificationsEnabled ? styles.notificationKnobOn : null,
                ]}
              />
            </View>
          </Pressable>
        </View>
      </View>

      <BottomNav activeTab="settings" onHomePress={onHomePress} onCalendarPress={onCalendarPress} onSettingsPress={onSettingsPress} />
    </View>
  );
}

const App = observer(function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Poppins_800ExtraBold,
  });
  const today = new Date();
  const activeTab = appState.activeTab.get();
  const selectedCharacter = appState.selectedCharacter.get();
  const remainingSeconds = appState.remainingSeconds.get();
  const viewingMonthState = appState.viewingMonth.get();
  const viewingMonth = new Date(viewingMonthState.year, viewingMonthState.month, 1);
  const usageDates = new Set(appState.usageDates.get());
  const settingsScreen = appState.settingsScreen.get();
  const notificationsEnabled = appState.notificationsEnabled.get();
  const accountInfo = appState.accountInfo.get();

  useEffect(() => {
    if (activeTab !== "timer") {
      return undefined;
    }

    const timer = setInterval(() => {
      appState.remainingSeconds.set((current) => {
        if (current <= 1) {
          clearInterval(timer);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeTab]);

  if (!fontsLoaded) {
    return null;
  }

  function recordUsage(date = new Date()) {
    const dateKey = formatDateKey(date);
    const current = appState.usageDates.get();
    if (!current.includes(dateKey)) {
      appState.usageDates.set([...current, dateKey]);
    }
  }

  function handleStart(characterKey) {
    appState.selectedCharacter.set(characterKey);
    appState.remainingSeconds.set(characters[characterKey].durationSeconds);
    recordUsage();
    appState.activeTab.set("timer");
  }

  function goHome(characterKey = "paul") {
    appState.selectedCharacter.set(characterKey);
    appState.activeTab.set("home");
  }

  function goToCalendar() {
    recordUsage();
    appState.viewingMonth.set({
      year: today.getFullYear(),
      month: today.getMonth(),
    });
    appState.activeTab.set("calendar");
  }

  function goToSettings() {
    appState.settingsScreen.set("main");
    appState.activeTab.set("settings");
  }

  function handleChangeAccountInfo(field, value) {
    appState.accountInfo[field].set(value);
  }

  function handleStop() {
    appState.remainingSeconds.set(characters[selectedCharacter].durationSeconds);
    goHome(selectedCharacter);
  }

  const currentIndex = homeOrder.indexOf(selectedCharacter);
  const previousCharacter = currentIndex > 0 ? homeOrder[currentIndex - 1] : null;
  const nextCharacter = currentIndex < homeOrder.length - 1 ? homeOrder[currentIndex + 1] : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {activeTab === "home" ? (
        <HomeScreen
          characterKey={selectedCharacter}
          onStart={() => handleStart(selectedCharacter)}
          onBack={previousCharacter ? () => appState.selectedCharacter.set(previousCharacter) : undefined}
          onNext={nextCharacter ? () => appState.selectedCharacter.set(nextCharacter) : undefined}
          onHomePress={() => goHome()}
          onCalendarPress={goToCalendar}
          onSettingsPress={goToSettings}
        />
      ) : null}

      {activeTab === "timer" ? (
        <TimerScreen
          characterKey={selectedCharacter}
          remainingSeconds={remainingSeconds}
          onStop={handleStop}
          onHomePress={() => goHome()}
          onCalendarPress={goToCalendar}
          onSettingsPress={goToSettings}
        />
      ) : null}

      {activeTab === "calendar" ? (
        <CalendarScreen
          viewingMonth={viewingMonth}
          usageDates={usageDates}
          today={today}
          onPreviousMonth={() =>
            appState.viewingMonth.set({
              year: viewingMonth.getFullYear(),
              month: viewingMonth.getMonth() - 1,
            })
          }
          onNextMonth={() =>
            appState.viewingMonth.set({
              year: viewingMonth.getFullYear(),
              month: viewingMonth.getMonth() + 1,
            })
          }
          onHomePress={() => goHome()}
          onCalendarPress={goToCalendar}
          onSettingsPress={goToSettings}
        />
      ) : null}

      {activeTab === "settings" ? (
        <>
          {settingsScreen === "main" ? (
            <SettingsScreen
              onHomePress={() => goHome()}
              onCalendarPress={goToCalendar}
              onSettingsPress={goToSettings}
              onOpenAccountInformation={() => appState.settingsScreen.set("account")}
              onOpenNotifications={() => appState.settingsScreen.set("notifications")}
            />
          ) : null}

          {settingsScreen === "account" ? (
            <AccountInformationScreen
              accountInfo={accountInfo}
              onChangeAccountInfo={handleChangeAccountInfo}
              onBack={() => appState.settingsScreen.set("main")}
              onHomePress={() => goHome()}
              onCalendarPress={goToCalendar}
              onSettingsPress={goToSettings}
            />
          ) : null}

          {settingsScreen === "notifications" ? (
            <NotificationsScreen
              notificationsEnabled={notificationsEnabled}
              onToggleNotifications={() => appState.notificationsEnabled.set((current) => !current)}
              onBack={() => appState.settingsScreen.set("main")}
              onHomePress={() => goHome()}
              onCalendarPress={goToCalendar}
              onSettingsPress={goToSettings}
            />
          ) : null}
        </>
      ) : null}
    </SafeAreaView>
  );
});

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "space-between",
  },
  content: {
    alignItems: "center",
    paddingTop: 30,
    paddingHorizontal: 16,
  },
  timerContent: {
    alignItems: "center",
    paddingTop: 30,
    paddingHorizontal: 12,
  },
  calendarContent: {
    alignItems: "center",
    paddingTop: 30,
    paddingHorizontal: 12,
  },
  settingsContent: {
    alignItems: "center",
    paddingTop: 30,
    paddingHorizontal: 18,
  },
  logo: {
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 64,
    lineHeight: 64,
    color: "#111111",
    letterSpacing: -3.4,
    paddingTop: 8,
    paddingBottom: 6,
  },
  description: {
    marginTop: 18,
    fontFamily: "Inter_400Regular",
    fontSize: 20,
    lineHeight: 24,
    color: "#111111",
    textAlign: "center",
  },
  durationLabel: {
    marginTop: 18,
    fontFamily: "Inter_400Regular",
    fontSize: 18,
    lineHeight: 22,
    color: "#111111",
    textAlign: "center",
  },
  characterStage: {
    marginTop: 24,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  arrowSlot: {
    width: 34,
    alignItems: "center",
  },
  startButton: {
    marginTop: 6,
  },
  startLabel: {
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 40,
    lineHeight: 46,
    color: "#111111",
  },
  timerDescription: {
    marginTop: 18,
    fontFamily: "Inter_400Regular",
    fontSize: 18,
    lineHeight: 22,
    color: "#111111",
    textAlign: "center",
  },
  timerCount: {
    marginTop: 10,
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 40,
    lineHeight: 44,
    color: "#111111",
    textAlign: "center",
  },
  timerIllustration: {
    marginTop: 24,
    width: 320,
    height: 320,
  },
  juliaTimerIllustration: {
    marginTop: 8,
    width: 350,
    height: 350,
    opacity: 0.92,
  },
  stopButton: {
    marginTop: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  stopLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 18,
    lineHeight: 22,
    color: "#111111",
  },
  calendarTitle: {
    marginTop: 10,
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 36,
    lineHeight: 40,
    color: "#111111",
  },
  settingsTitle: {
    marginTop: 10,
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 36,
    lineHeight: 46,
    color: "#111111",
  },
  calendarCard: {
    marginTop: 42,
    width: "100%",
    maxWidth: 360,
    borderWidth: 2,
    borderColor: "#1F1F1F",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16,
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  calendarMonthLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 22,
    lineHeight: 26,
    color: "#111111",
  },
  weekdayRow: {
    marginTop: 18,
    flexDirection: "row",
  },
  weekdayLabel: {
    flex: 1,
    textAlign: "center",
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    lineHeight: 14,
    color: "#1F1F1F",
  },
  daysGrid: {
    marginTop: 10,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: `${100 / 7}%`,
    alignItems: "center",
    marginBottom: 10,
    minHeight: 36,
  },
  dayCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  todayCircle: {
    backgroundColor: "#111111",
  },
  dayLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 14,
    color: "#111111",
  },
  todayLabel: {
    color: "#FFFFFF",
  },
  usageDot: {
    marginTop: 3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#A7A7A7",
  },
  usageDotOnDark: {
    backgroundColor: "#D8D8D8",
  },
  settingsSection: {
    marginTop: 60,
    width: "100%",
  },
  settingsPageBlock: {
    marginTop: 52,
    width: "100%",
  },
  settingsBackButton: {
    width: 28,
    marginBottom: 18,
  },
  settingsSectionTitle: {
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#111111",
  },
  settingsList: {
    marginTop: 16,
    width: "100%",
  },
  accountPageTitle: {
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 24,
    lineHeight: 28,
    color: "#111111",
  },
  accountList: {
    marginTop: 18,
    width: "100%",
  },
  accountInput: {
    paddingVertical: 14,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    color: "#111111",
  },
  notificationsCopy: {
    marginTop: 10,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    color: "#111111",
  },
  notificationsCard: {
    marginTop: 28,
    width: "100%",
    borderWidth: 1,
    borderColor: "#808A6D",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  notificationsTitle: {
    fontFamily: "Poppins_800ExtraBold",
    fontSize: 18,
    lineHeight: 22,
    color: "#111111",
  },
  notificationsStatus: {
    marginTop: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    lineHeight: 18,
    color: "#808080",
  },
  notificationToggle: {
    width: 54,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#D1D1D1",
    paddingHorizontal: 4,
    justifyContent: "center",
  },
  notificationToggleOn: {
    backgroundColor: "#111111",
  },
  notificationKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  notificationKnobOn: {
    alignSelf: "flex-end",
  },
  settingsRow: {
    paddingVertical: 14,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    color: "#111111",
  },
  settingsDelete: {
    paddingVertical: 14,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    color: "#FF4A4A",
  },
  settingsDivider: {
    height: 1,
    backgroundColor: "#808A6D",
  },
  logoutButton: {
    marginTop: 42,
    minWidth: 110,
    borderWidth: 1,
    borderColor: "#2D3A1F",
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    color: "#FF4A4A",
  },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
  },
  navItem: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});
