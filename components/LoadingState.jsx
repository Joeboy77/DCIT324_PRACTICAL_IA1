import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function LoadingState() {
  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F4]" edges={["top", "left", "right"]}>
      <View className="flex-1 justify-center px-5 pb-20">
        <ActivityIndicator color="#166534" size="small" />
        <Text className="mt-4 text-center text-[17px] font-semibold text-[#171717]">
          Loading news...
        </Text>
        <Text className="mt-2 text-center text-sm text-[#6B7280]">
          Collecting the latest campus stories.
        </Text>
        <View className="mt-8 gap-3">
          {[0, 1, 2].map((item) => (
            <View key={item} className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
              <View className="h-2.5 w-16 rounded-full bg-[#E7E5E4]" />
              <View className="mt-4 h-4 w-11/12 rounded-full bg-[#E7E5E4]" />
              <View className="mt-2 h-4 w-8/12 rounded-full bg-[#F0EFED]" />
              <View className="mt-5 h-3 w-full rounded-full bg-[#F0EFED]" />
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
