import { RefreshCw, WifiOff } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function ErrorState({ message, onRetry }) {
  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F4]" edges={["top", "left", "right"]}>
      <View className="flex-1 items-center justify-center px-8 pb-20">
        <View className="h-14 w-14 items-center justify-center rounded-full bg-[#ECF4ED]">
          <WifiOff color="#166534" size={25} strokeWidth={1.8} />
        </View>
        <Text className="mt-5 text-center text-xl font-bold text-[#171717]">
          News is unavailable
        </Text>
        <Text className="mt-3 max-w-[310px] text-center text-[15px] leading-6 text-[#6B7280]">
          {message}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Try loading the news again"
          onPress={onRetry}
          className="mt-6 min-h-12 flex-row items-center gap-2 rounded-xl bg-[#166534] px-5 py-3 active:opacity-80"
        >
          <RefreshCw color="#FFFFFF" size={17} strokeWidth={2.2} />
          <Text className="text-sm font-bold text-white">Try again</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
