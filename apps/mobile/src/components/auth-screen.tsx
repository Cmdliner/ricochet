import type { ReactNode } from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Text } from "@/components/ui/text";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogoMark } from "./logo-mark";
import { Wordmark } from "./wordmark";

type AuthScreenProps = {
  art?: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthScreen({ art, title, subtitle, children, footer }: AuthScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-canvas">
        <KeyboardAwareScrollView
          bottomOffset={64}
          // A style, not a className: NativeWind does not style the content of this third-party scroll view.
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-8 gap-3">
            <View className="flex-row items-center gap-3">
              <LogoMark size={44} />
              <Wordmark size={36} />
            </View>
            {art ? <View className="items-center py-2">{art}</View> : null}
            <View className="gap-2">
              <Text className="font-display text-[32px] leading-[38px] tracking-tight text-ink">{title}</Text>
              <Text className="text-base leading-6 text-muted">{subtitle}</Text>
            </View>
          </View>
          <View className="gap-5">{children}</View>
          {footer ? <View className="mt-auto items-center gap-2 pt-8">{footer}</View> : null}
        </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
