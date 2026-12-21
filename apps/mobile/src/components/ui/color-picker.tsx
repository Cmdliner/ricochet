import { Ionicons } from "@expo/vector-icons";
import { HUB_COLORS, type HubColor } from "@ricochet/shared";
import { Pressable, View } from "react-native";
import { hubGradients } from "@/theme/gradients";
import { useTheme } from "@/theme/theme-provider";
import { Gradient } from "./gradient";

export function ColorPicker({ value, onChange }: { value: HubColor; onChange: (color: HubColor) => void }) {
  const { colors } = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Colour" className="flex-row gap-3">
      {HUB_COLORS.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="radio"
            accessibilityLabel={option}
            accessibilityState={{ selected }}
            onPress={() => onChange(option)}
            style={{ borderColor: selected ? colors.ink : "transparent" }}
            className="size-12 rounded-full border-[3px] p-0.5"
          >
            <View className="flex-1 items-center justify-center overflow-hidden rounded-full">
              <Gradient stops={hubGradients[option]} />
              {selected ? <Ionicons name="checkmark" size={20} color="#ffffff" /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
