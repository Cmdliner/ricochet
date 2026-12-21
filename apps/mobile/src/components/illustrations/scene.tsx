import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";
import { Image, View, type ImageSourcePropType, type ViewStyle } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import type { GradientStops } from "@/theme/gradients";
import { useTheme } from "@/theme/theme-provider";

export const photos = {
  mira: require("../../../assets/photos/face-mira.webp"),
  jonah: require("../../../assets/photos/face-jonah.webp"),
  dami: require("../../../assets/photos/face-dami.webp"),
  tola: require("../../../assets/photos/face-tola.webp"),
  leo: require("../../../assets/photos/face-leo.webp"),
  noteA: require("../../../assets/photos/note-a.webp"),
  noteB: require("../../../assets/photos/note-b.webp"),
} as const;

const BASE_WIDTH = 300;

type SceneProps = { width?: number; height?: number; label: string; children: ReactNode };

/** A fixed-size canvas the art is laid out on, scaled to the width asked for. */
export function Scene({ width = BASE_WIDTH, height = 200, label, children }: SceneProps) {
  const scale = width / BASE_WIDTH;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label} style={{ width, height: height * scale, alignItems: "center", justifyContent: "center" }}>
      <View style={{ width: BASE_WIDTH, height, transform: [{ scale }] }}>
        <Glow x={70} y={height * 0.35} color="#e9714e" />
        <Glow x={235} y={height * 0.65} color="#7c5cf0" />
        {children}
      </View>
    </View>
  );
}

function Glow({ x, y, color }: { x: number; y: number; color: string }) {
  const size = 220;
  const id = `glow-${color.slice(1)}`;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: x - size / 2, top: y - size / 2 }}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={0.28} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

export function At({ x, y, rotate = 0, children, style }: { x: number; y: number; rotate?: number; children: ReactNode; style?: ViewStyle }) {
  return <View style={[{ position: "absolute", left: x, top: y, transform: [{ rotate: `${rotate}deg` }] }, style]}>{children}</View>;
}

export function Face({ source, size }: { source: ImageSourcePropType; size: number }) {
  const { colors } = useTheme();
  return <Image source={source} style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 3, borderColor: colors.surface }} />;
}

const SHADOW: ViewStyle = { shadowColor: "#000000", shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 6 };

export function Card({ children, width, style }: { children: ReactNode; width?: number; style?: ViewStyle }) {
  const { colors } = useTheme();
  return (
    <View style={[{ width, borderRadius: 18, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, padding: 10 }, SHADOW, style]}>
      {children}
    </View>
  );
}

export function Tile({ stops, size, icon }: { stops: GradientStops; size: number; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={[{ borderRadius: size * 0.32 }, SHADOW]}>
      <View style={{ width: size, height: size, borderRadius: size * 0.32, overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
        <Gradient stops={stops} />
        <Ionicons name={icon} size={size * 0.46} color="#ffffff" />
      </View>
    </View>
  );
}

export function Pill({ stops, icon, label }: { stops: GradientStops; icon: keyof typeof Ionicons.glyphMap; label: string }) {
  return (
    <View style={[{ borderRadius: 999 }, SHADOW]}>
      <View style={{ borderRadius: 999, overflow: "hidden", flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8 }}>
        <Gradient stops={stops} />
        <Ionicons name={icon} size={14} color="#ffffff" />
        <Text className="font-sans-bold text-xs text-white">{label}</Text>
      </View>
    </View>
  );
}

export function Wave({ color, bars = [8, 14, 22, 12, 26, 16, 10, 20, 12, 7] }: { color: string; bars?: number[] }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 3, height: 28 }}>
      {bars.map((height, index) => (
        <View key={index} style={{ width: 3, height, borderRadius: 2, backgroundColor: color, opacity: index < 6 ? 1 : 0.4 }} />
      ))}
    </View>
  );
}

export function Line({ width }: { width: number }) {
  const { colors } = useTheme();
  return <View style={{ width, height: 7, borderRadius: 4, backgroundColor: colors.line }} />;
}
