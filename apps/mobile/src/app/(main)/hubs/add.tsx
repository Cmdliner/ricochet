import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, View } from "react-native";
import { Gradient } from "@/components/ui/gradient";
import { PressableScale } from "@/components/ui/pressable-scale";
import { Sheet } from "@/components/ui/sheet";
import { Text } from "@/components/ui/text";
import { accentGradient, violetGradient, type GradientStops } from "@/theme/gradients";

const FACES = [
  require("../../../../assets/photos/face-mira.webp"),
  require("../../../../assets/photos/face-jonah.webp"),
  require("../../../../assets/photos/face-dami.webp"),
];

type ChoiceProps = {
  stops: GradientStops;
  title: string;
  body: string;
  onPress: () => void;
  children: React.ReactNode;
};

function Choice({ stops, title, body, onPress, children }: ChoiceProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${body}`}
      scaleTo={0.98}
      onPress={onPress}
      className="overflow-hidden rounded-[28px] p-5"
    >
      <Gradient stops={stops} />
      <View className="absolute -top-10 -right-8 size-36 rounded-full bg-white/10" />
      <View className="h-14 justify-center">{children}</View>
      <View className="mt-4 flex-row items-end gap-3">
        <View className="flex-1 gap-1">
          <Text className="font-display text-[20px] tracking-tight text-white">{title}</Text>
          <Text className="text-[14px] leading-5 text-white/85">{body}</Text>
        </View>
        <View className="size-10 items-center justify-center rounded-full bg-white">
          <Ionicons name="arrow-forward" size={19} color="#12141c" />
        </View>
      </View>
    </PressableScale>
  );
}

export default function AddHub() {
  return (
    <Sheet title="Add a hub" scroll={false}>
      <View className="gap-3 pb-2">
        <Choice
          stops={accentGradient}
          title="Create a hub"
          body="A home for your people, with a room for every topic."
          onPress={() => router.replace("/hubs/new")}
        >
          <View className="flex-row items-center">
            {FACES.map((face, index) => (
              <Image key={index} source={face} style={{ width: 46, height: 46, borderRadius: 23, borderWidth: 2.5, borderColor: "#ffffff", marginLeft: index === 0 ? 0 : -14 }} />
            ))}
            <View style={{ marginLeft: -14 }} className="size-[46px] items-center justify-center rounded-full border-[2.5px] border-white bg-white/25">
              <Ionicons name="add" size={22} color="#ffffff" />
            </View>
          </View>
        </Choice>

        <Choice
          stops={violetGradient}
          title="Join with a code"
          body="Got an invite? Enter the code and walk right in."
          onPress={() => router.replace("/hubs/join")}
        >
          <View className="flex-row gap-1.5" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {["J", "O", "I", "N"].map((letter) => (
              <View key={letter} className="h-12 w-10 items-center justify-center rounded-xl bg-white/20">
                <Text className="font-display text-[20px] text-white">{letter}</Text>
              </View>
            ))}
          </View>
        </Choice>
      </View>
    </Sheet>
  );
}
