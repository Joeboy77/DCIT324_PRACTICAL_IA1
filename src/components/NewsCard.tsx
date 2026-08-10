import { Pressable, StyleSheet, Text, View } from "react-native";

export type Post = {
	id: number;
	userId: number;
	title: string;
	body: string;
};

type Props = {
	post: Post;
	onPress: () => void;
};

export default function NewsCard({ post, onPress }: Props) {
	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
		>
			<View style={styles.tagRow}>
				<View style={styles.tag}>
					<Text style={styles.tagText}>NEWS</Text>
				</View>
			</View>

			<Text style={styles.title} numberOfLines={2}>
				{post.title}
			</Text>

			<Text style={styles.body} numberOfLines={2}>
				{post.body}
			</Text>

			<View style={styles.readMoreRow}>
				<Text style={styles.readMore}>Read More</Text>
				<Text style={styles.arrow}>→</Text>
			</View>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: "#FFFFFF",
		borderRadius: 16,
		padding: 18,
		marginBottom: 14,
		shadowColor: "#10233F",
		shadowOpacity: 0.06,
		shadowRadius: 8,
		shadowOffset: { width: 0, height: 2 },
		elevation: 2,
	},
	cardPressed: {
		opacity: 0.85,
		transform: [{ scale: 0.99 }],
	},
	tagRow: {
		flexDirection: "row",
		marginBottom: 10,
	},
	tag: {
		backgroundColor: "#E3F0FE",
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 12,
	},
	tagText: {
		color: "#208AEF",
		fontSize: 11,
		fontWeight: "800",
		letterSpacing: 1,
	},
	title: {
		fontSize: 17,
		fontWeight: "700",
		color: "#10233F",
		lineHeight: 23,
		textTransform: "capitalize",
	},
	body: {
		marginTop: 8,
		fontSize: 14,
		lineHeight: 20,
		color: "#5B6B7F",
	},
	readMoreRow: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: 12,
	},
	readMore: {
		color: "#208AEF",
		fontSize: 14,
		fontWeight: "700",
	},
	arrow: {
		color: "#208AEF",
		fontSize: 16,
		marginLeft: 4,
	},
});
