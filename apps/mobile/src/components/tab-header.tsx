import type { ReactNode } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/text";
import { LogoMark } from "./logo-mark";
import { Wordmark } from "./wordmark";

/** The top of a tab. Without a title it shows the brand, which belongs on the home tab only. */
export function TabHeader({ title, right }: { title?: string; right?: ReactNode }) {
  return (
    <View className="min-h-[76px] flex-row items-center justify-between gap-3 px-5 pt-4 pb-2">
      {title ? (
        <Text accessibilityRole="header" className="flex-1 font-display text-[30px] tracking-tight text-ink" numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View className="flex-row items-center gap-2.5">
          <LogoMark size={34} />
          <Wordmark size={30} />
        </View>
      )}
      {right ? <View className="flex-row items-center gap-2">{right}</View> : null}
    </View>
  );
}
