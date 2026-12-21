import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { Gradient } from "@/components/ui/gradient";
import { accentGradient, hubGradients, violetGradient } from "@/theme/gradients";
import { At, Face, photos, Scene, Tile } from "./scene";

export function ProfileArt({ width }: { width?: number }) {
  return (
    <Scene width={width} height={180} label="Your profile, among your people">
      <At x={96} y={36}>
        <View style={{ width: 108, height: 108, borderRadius: 54, overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
          <Gradient stops={accentGradient} />
          <Ionicons name="camera" size={40} color="#ffffff" />
        </View>
      </At>
      <At x={34} y={30}>
        <Face source={photos.tola} size={48} />
      </At>
      <At x={42} y={110} rotate={-8}>
        <Tile stops={violetGradient} size={44} icon="happy" />
      </At>
      <At x={226} y={24} rotate={8}>
        <Tile stops={hubGradients.mint} size={42} icon="heart" />
      </At>
      <At x={218} y={104}>
        <Face source={photos.leo} size={54} />
      </At>
    </Scene>
  );
}
