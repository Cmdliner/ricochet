import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUnreadActivity } from "@/features/activity/store";
import { useHubsStore } from "@/features/hubs/store";
import { useTheme } from "@/theme/theme-provider";

type IconName = keyof typeof Ionicons.glyphMap;

export default function TabsLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const activityUnread = useUnreadActivity();
  const chatsUnread = useHubsStore((s) => s.chats.filter((c) => !c.muted && (s.unread[c.id] ?? 0) > 0).length);

  const tab = (title: string, outline: IconName, filled: IconName, count = 0) => ({
    title,
    tabBarAccessibilityLabel: title,
    tabBarIcon: ({ focused }: { focused: boolean }) => (
      <View style={{ width: 56, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: focused ? `${colors.accent}2b` : "transparent" }}>
        <Ionicons name={focused ? filled : outline} size={22} color={focused ? colors.accentText : colors.muted} />
      </View>
    ),
    tabBarBadge: count > 0 ? count : undefined,
    tabBarBadgeStyle: { backgroundColor: colors.accent, color: colors.accentInk, fontFamily: "PlusJakartaSans_700Bold", fontSize: 10 },
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: "PlusJakartaSans_600SemiBold", fontSize: 11, marginTop: 4 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          height: 70 + insets.bottom,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen name="index" options={tab("Hubs", "grid-outline", "grid")} />
      <Tabs.Screen name="chats" options={tab("Chats", "chatbubble-outline", "chatbubble", chatsUnread)} />
      <Tabs.Screen name="activity" options={tab("Activity", "notifications-outline", "notifications", activityUnread)} />
      <Tabs.Screen name="you" options={tab("You", "person-outline", "person")} />
    </Tabs>
  );
}
