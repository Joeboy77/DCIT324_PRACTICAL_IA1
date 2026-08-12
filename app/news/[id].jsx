import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function firstValue(value) {
  return Array.isArray(value) ? value[0] : value ?? "";
}

export default function NewsDetailsScreen() {
  const params = useLocalSearchParams();

  // Home passes the selected post directly through Expo Router parameters.
  const id = firstValue(params.id);
  const title = firstValue(params.title);
  const body = firstValue(params.body);
  const storyNumber = id.padStart(2, "0");

  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F4]" edges={["left", "right", "bottom"]}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 44, paddingTop: 22 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-xs font-bold tracking-[1.8px] text-[#166534]">
          STORY {storyNumber}
        </Text>
        <Text className="mt-4 text-[32px] font-bold leading-[40px] text-[#171717]">
          {title || "Untitled story"}
        </Text>

        <View className="mt-5 flex-row items-center">
          <Text className="text-sm font-medium text-[#57534E]">Campus Desk</Text>
          <View className="mx-3 h-1 w-1 rounded-full bg-[#A8A29E]" />
          <Text className="text-sm text-[#78716C]">Post {id || "—"}</Text>
        </View>

        <View className="my-7 h-px bg-[#D6D3D1]" />

        <Text className="text-[19px] leading-8 text-[#292524]">
          {body || "No story content was provided."}
        </Text>

        <View className="mt-12 rounded-2xl border border-[#E7E5E4] bg-white p-5">
          <Text className="text-[11px] font-bold tracking-[1.6px] text-[#166534]">
            POST INFORMATION
          </Text>
          <View className="mt-4 flex-row items-center justify-between border-t border-[#F0EFED] pt-4">
            <Text className="text-sm text-[#78716C]">Post ID</Text>
            <Text className="text-base font-semibold text-[#171717]">{id || "—"}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
