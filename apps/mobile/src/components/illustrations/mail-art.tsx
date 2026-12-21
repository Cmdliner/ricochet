import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import { accentGradient, violetGradient } from "@/theme/gradients";
import { useTheme } from "@/theme/theme-provider";
import { At, Card, Pill, Scene, Tile } from "./scene";

export function MailArt({ width }: { width?: number }) {
  const { colors } = useTheme();
  return (
    <Scene width={width} height={180} label="A sign in code arriving by email">
      <At x={40} y={44}>
        <Card width={220} style={{ padding: 16, gap: 12, alignItems: "center" }}>
          <Text className="font-sans-semibold text-xs text-muted">Your sign-in code</Text>
          <View style={{ flexDirection: "row", gap: 5 }}>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <View key={index} style={{ width: 27, height: 34, borderRadius: 9, backgroundColor: colors.raised, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                {index < 3 ? <Gradient stops={accentGradient} /> : null}
                <Ionicons name="ellipse" size={8} color={index < 3 ? "#ffffff" : colors.muted} />
              </View>
            ))}
          </View>
        </Card>
      </At>
      <At x={22} y={20} rotate={-10}>
        <Tile stops={violetGradient} size={52} icon="mail" />
      </At>
      <At x={186} y={146} rotate={3}>
        <Pill stops={accentGradient} icon="checkmark-circle" label="Sent to you" />
      </At>
    </Scene>
  );
}
