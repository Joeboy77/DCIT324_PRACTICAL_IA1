import { ArrowUpRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function NewsCard({ post, onPress }) {
  const storyNumber = String(post.id).padStart(2, "0");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Read story ${post.id}: ${post.title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      className="rounded-2xl border border-[#E7E5E4] bg-white p-5"
    >
      <Text className="text-[11px] font-bold tracking-[1.7px] text-[#166534]">
        STORY {storyNumber}
      </Text>
      <Text
        className="mt-3 text-[21px] font-bold leading-7 text-[#171717]"
        numberOfLines={3}
      >
        {post.title}
      </Text>
      <Text className="mt-3 text-[15px] leading-6 text-[#6B7280]" numberOfLines={3}>
        {post.body}
      </Text>
      <View className="mt-5 flex-row items-center justify-between border-t border-[#F0EFED] pt-4">
        <Text className="text-sm font-semibold text-[#166534]">Read story</Text>
        <ArrowUpRight color="#166534" size={19} strokeWidth={2} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    shadowColor: "#1C1917",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.045,
    shadowRadius: 7,
    elevation: 1,
  },
  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.992 }],
  },
});
