import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import { accentGradient, hubGradients, violetGradient } from "@/theme/gradients";
import { useTheme } from "@/theme/theme-provider";
import { At, Card, Face, Line, photos, Pill, Scene, Tile, Wave } from "./scene";

type ArtProps = { width?: number };

export function HubsArt({ width }: ArtProps) {
  return (
    <Scene width={width} label="A community gathering in hubs">
      <At x={36} y={38} rotate={-10}>
        <Tile stops={hubGradients.sky} size={78} icon="musical-notes" />
      </At>
      <At x={188} y={26} rotate={9}>
        <Tile stops={hubGradients.mint} size={70} icon="game-controller" />
      </At>
      <At x={102} y={58}>
        <Tile stops={accentGradient} size={98} icon="people" />
      </At>
      <At x={46} y={134}>
        <Face source={photos.mira} size={50} />
      </At>
      <At x={212} y={118}>
        <Face source={photos.jonah} size={56} />
      </At>
      <At x={118} y={166}>
        <Pill stops={violetGradient} icon="radio-button-on" label="12 online" />
      </At>
    </Scene>
  );
}

export function ChatsArt({ width }: ArtProps) {
  const { colors } = useTheme();
  return (
    <Scene width={width} label="Two friends trading messages and voice notes">
      <At x={18} y={30}>
        <Face source={photos.dami} size={48} />
      </At>
      <At x={74} y={36}>
        <Card width={156} style={{ borderBottomLeftRadius: 4, gap: 8, padding: 14 }}>
          <Line width={118} />
          <Line width={82} />
        </Card>
      </At>
      <At x={66} y={114}>
        <View style={{ borderRadius: 20, borderBottomRightRadius: 4, overflow: "hidden", flexDirection: "row", alignItems: "center", gap: 10, padding: 12 }}>
          <Gradient stops={accentGradient} />
          <View className="size-8 items-center justify-center rounded-full bg-white">
            <Ionicons name="play" size={15} color="#e5537a" />
          </View>
          <Wave color="#ffffff" />
          <Text className="font-sans-bold text-xs text-white">0:14</Text>
        </View>
      </At>
      <At x={238} y={110}>
        <Face source={photos.leo} size={48} />
      </At>
      <At x={232} y={16} rotate={8}>
        <View style={{ borderRadius: 32, borderWidth: 3, borderColor: colors.surface }}>
          <Face source={photos.noteA} size={58} />
        </View>
      </At>
    </Scene>
  );
}

function Note({ face, text, icon, stops }: { face: number; text: number; icon: keyof typeof Ionicons.glyphMap; stops: readonly [string, string] }) {
  return (
    <Card width={224} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Face source={face} size={38} />
      <View style={{ flex: 1, gap: 7 }}>
        <Line width={text} />
        <Line width={text * 0.6} />
      </View>
      <View style={{ width: 28, height: 28, borderRadius: 14, overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
        <Gradient stops={stops} />
        <Ionicons name={icon} size={14} color="#ffffff" />
      </View>
    </Card>
  );
}

export function ActivityArt({ width }: ArtProps) {
  return (
    <Scene width={width} label="Mentions, reactions and invites arriving">
      <At x={24} y={18} rotate={-3}>
        <Note face={photos.tola} text={110} icon="at" stops={violetGradient} />
      </At>
      <At x={52} y={74} rotate={2}>
        <Note face={photos.jonah} text={96} icon="heart" stops={accentGradient} />
      </At>
      <At x={32} y={132} rotate={-1}>
        <Note face={photos.mira} text={104} icon="mail-open" stops={hubGradients.mint} />
      </At>
    </Scene>
  );
}

export function SearchArt({ width = 260 }: ArtProps) {
  const { colors } = useTheme();
  return (
    <Scene width={width} label="Nothing matched">
      <At x={58} y={44} style={{ opacity: 0.45 }}>
        <Face source={photos.leo} size={54} />
      </At>
      <At x={196} y={34} style={{ opacity: 0.45 }}>
        <Face source={photos.tola} size={46} />
      </At>
      <At x={188} y={128} style={{ opacity: 0.45 }}>
        <Face source={photos.dami} size={42} />
      </At>
      <At x={96} y={46}>
        <View style={{ width: 108, height: 108, borderRadius: 54, borderWidth: 8, borderColor: colors.ink, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" }}>
          <Text className="font-display text-[40px] text-muted">?</Text>
        </View>
      </At>
      <At x={186} y={146} rotate={-45}>
        <View style={{ width: 14, height: 46, borderRadius: 7, overflow: "hidden" }}>
          <Gradient stops={accentGradient} />
        </View>
      </At>
    </Scene>
  );
}

const SAMPLE_PODS = [
  { name: "general", icon: "chatbubbles", stops: accentGradient, x: 34 },
  { name: "events", icon: "calendar", stops: violetGradient, x: 62 },
  { name: "photos", icon: "camera", stops: hubGradients.mint, x: 46 },
] as const;

export function PodsArt({ width }: ArtProps) {
  return (
    <Scene width={width} label="Rooms for each topic">
      {SAMPLE_PODS.map((pod, index) => (
        <At key={pod.name} x={pod.x} y={26 + index * 54}>
          <Card width={204} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 8 }}>
            <Tile stops={pod.stops} size={30} icon={pod.icon} />
            <Text className="font-sans-bold text-[14px] text-ink"># {pod.name}</Text>
          </Card>
        </At>
      ))}
    </Scene>
  );
}
