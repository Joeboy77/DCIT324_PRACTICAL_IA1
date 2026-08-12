import { Newspaper } from "lucide-react-native";
import { Text, View } from "react-native";

export function EmptyState() {
  return (
    <View className="items-center rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12">
      <Newspaper color="#78716C" size={26} strokeWidth={1.7} />
      <Text className="mt-4 text-center text-base font-semibold text-[#292524]">
        No news available right now.
      </Text>
    </View>
  );
}
