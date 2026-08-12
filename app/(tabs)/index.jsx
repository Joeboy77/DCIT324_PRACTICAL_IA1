import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Newspaper } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "../../components/EmptyState";
import { ErrorState } from "../../components/ErrorState";
import { LoadingState } from "../../components/LoadingState";
import { NewsCard } from "../../components/NewsCard";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

export default function HomeScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(POSTS_URL);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const fetchedPosts = await response.json();
      setPosts(fetchedPosts);
    } catch (requestError) {
      console.error("Unable to fetch campus news:", requestError);
      setError("Unable to load news. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handlePostPress = (post) => {
    router.push({
      pathname: "/news/[id]",
      params: {
        id: String(post.id),
        title: post.title,
        body: post.body,
      },
    });
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={fetchPosts} />;
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F4]" edges={["top", "left", "right"]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <NewsCard post={item} onPress={() => handlePostPress(item)} />
        )}
        ListHeaderComponent={<HomeHeader updateCount={posts.length} />}
        ListEmptyComponent={<EmptyState />}
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

function HomeHeader({ updateCount }) {
  return (
    <View className="pb-5 pt-4">
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#166534]">
          <Newspaper color="#FFFFFF" size={21} strokeWidth={1.9} />
        </View>
        <Text className="text-[23px] font-black tracking-[2.5px] text-[#171717]">
          CAMPUS NEWS
        </Text>
      </View>
      <Text className="mt-4 max-w-[310px] text-[15px] leading-6 text-[#6B7280]">
        Stories, notices and updates from around campus.
      </Text>
      <View className="my-6 h-px bg-[#D6D3D1]" />
      <View className="flex-row items-end justify-between">
        <Text className="text-xs font-bold tracking-[1.8px] text-[#166534]">
          LATEST STORIES
        </Text>
        <Text className="text-sm text-[#78716C]">
          {updateCount} {updateCount === 1 ? "update" : "updates"}
        </Text>
      </View>
    </View>
  );
}
