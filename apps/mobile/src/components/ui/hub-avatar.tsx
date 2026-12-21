import { Ionicons } from "@expo/vector-icons";
import { defaultHubIcon, type HubColor, type HubIcon } from "@ricochet/shared";
import { View } from "react-native";
import { hubGradients } from "@/theme/gradients";
import { Gradient } from "./gradient";

type HubAvatarProps = {
  name: string;
  color: HubColor;
  icon?: HubIcon;
  size?: number;
};

export function HubAvatar({ name, color, icon, size = 54 }: HubAvatarProps) {
  const glyph = icon ?? defaultHubIcon(name);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Gradient stops={hubGradients[color]} />
      <Ionicons name={glyph} size={size * 0.48} color="#ffffff" />
    </View>
  );
}
