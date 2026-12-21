import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from "@expo-google-fonts/plus-jakarta-sans";
import { InterTight_700Bold, InterTight_800ExtraBold } from "@expo-google-fonts/inter-tight";

// One file per weight, so each weight is its own font family (see fontFamily in tailwind.config.js).
export const FONT_ASSETS = {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  // The wordmark and splash keep the typeface the logo was drawn in, the same as the website.
  InterTight_700Bold,
  InterTight_800ExtraBold,
};
