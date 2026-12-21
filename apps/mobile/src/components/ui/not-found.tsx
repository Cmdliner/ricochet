import { router } from "expo-router";
import { View } from "react-native";
import { SearchArt } from "@/components/illustrations/empty-art";
import { Text } from "@/components/ui/text";
import { Button } from "./button";

export function NotFound({ what }: { what: string }) {
  return (
    <View className="flex-1 items-center justify-center gap-3 px-8">
      <SearchArt />
      <Text className="mt-2 font-display text-2xl tracking-tight text-ink">{what} not found</Text>
      <Text className="text-center leading-6 text-muted">It may have been deleted, or you may no longer have access.</Text>
      <Button label="Go home" className="mt-3 px-10" onPress={() => router.replace("/")} />
    </View>
  );
}
