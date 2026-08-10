import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NewsCard, { type Post } from "@/components/NewsCard";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function HomeScreen() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const loadPosts = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await fetch(API_URL);
			if (!response.ok) {
				throw new Error(`Request failed with status ${response.status}`);
			}
			const data: Post[] = await response.json();
			setPosts(data);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Something went wrong");
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		loadPosts();
	}, [loadPosts]);

	const openDetails = (post: Post) => {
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
		return (
			<SafeAreaView style={styles.safeArea}>
				<View style={styles.centered}>
					<ActivityIndicator size="large" color="#208AEF" />
					<Text style={styles.loadingText}>Loading news...</Text>
				</View>
			</SafeAreaView>
		);
	}

	if (error) {
		return (
			<SafeAreaView style={styles.safeArea}>
				<View style={styles.centered}>
					<Text style={styles.errorEmoji}>📡</Text>
					<Text style={styles.errorTitle}>Unable to load news</Text>
					<Text style={styles.errorMessage}>
						Please check your internet connection and try again.
					</Text>
					<Pressable
						style={({ pressed }) => [
							styles.retryButton,
							pressed && styles.retryButtonPressed,
						]}
						onPress={loadPosts}
					>
						<Text style={styles.retryButtonText}>Try Again</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<FlatList
				data={posts}
				keyExtractor={(item) => String(item.id)}
				renderItem={({ item }) => (
					<NewsCard post={item} onPress={() => openDetails(item)} />
				)}
				contentContainerStyle={styles.listContent}
				ListHeaderComponent={
					<View style={styles.header}>
						<Text style={styles.brand}>CAMPUS NEWS</Text>
						<Text style={styles.tagline}>The latest stories from campus</Text>
					</View>
				}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: "#F2F5F9",
	},
	centered: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		padding: 32,
		backgroundColor: "#F2F5F9",
	},
	loadingText: {
		marginTop: 14,
		fontSize: 16,
		color: "#5B6B7F",
	},
	errorEmoji: {
		fontSize: 44,
		marginBottom: 10,
	},
	errorTitle: {
		fontSize: 18,
		fontWeight: "700",
		color: "#10233F",
	},
	errorMessage: {
		marginTop: 8,
		fontSize: 14,
		color: "#5B6B7F",
		textAlign: "center",
		lineHeight: 20,
	},
	retryButton: {
		marginTop: 20,
		backgroundColor: "#208AEF",
		paddingHorizontal: 28,
		paddingVertical: 12,
		borderRadius: 24,
	},
	retryButtonPressed: {
		opacity: 0.8,
	},
	retryButtonText: {
		color: "#FFFFFF",
		fontSize: 15,
		fontWeight: "600",
	},
	listContent: {
		padding: 16,
		paddingBottom: 32,
	},
	header: {
		paddingVertical: 14,
		paddingHorizontal: 4,
		marginBottom: 6,
	},
	brand: {
		fontSize: 26,
		fontWeight: "800",
		letterSpacing: 1.5,
		color: "#10233F",
	},
	tagline: {
		marginTop: 4,
		fontSize: 14,
		color: "#5B6B7F",
	},
});
