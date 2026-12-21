import { Text } from "@/components/ui/text";
import { accentGradient, violetGradient } from "@/theme/gradients";
import { At, Card, Face, photos, Pill, Scene, Wave } from "./scene";
import { useTheme } from "@/theme/theme-provider";

export function WelcomeArt({ width }: { width?: number }) {
  const { colors } = useTheme();
  return (
    <Scene width={width} height={196} label="Friends chatting with voice and video notes">
      <At x={104} y={34}>
        <Face source={photos.noteB} size={100} />
      </At>
      <At x={28} y={24}>
        <Face source={photos.mira} size={54} />
      </At>
      <At x={226} y={18}>
        <Face source={photos.jonah} size={46} />
      </At>
      <At x={232} y={112}>
        <Face source={photos.dami} size={52} />
      </At>
      <At x={18} y={108} rotate={-4}>
        <Card style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 6 }}>
          <Wave color={colors.accent} bars={[8, 16, 24, 12, 20, 10, 14]} />
          <Text className="font-sans-bold text-xs text-ink">0:09</Text>
        </Card>
      </At>
      <At x={166} y={142} rotate={4}>
        <Pill stops={violetGradient} icon="videocam" label="video note" />
      </At>
      <At x={62} y={162} rotate={-2}>
        <Pill stops={accentGradient} icon="chatbubble" label="hey!" />
      </At>
    </Scene>
  );
}
