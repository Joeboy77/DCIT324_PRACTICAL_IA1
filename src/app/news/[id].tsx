import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function NewsDetailsScreen() {
	const { id, title, body } = useLocalSearchParams<{
		id?: string;
		title?: string;
		body?: string;
	}>();

	return (
		<ScrollView style={styles.container} contentContainerStyle={styles.content}>
			<View style={styles.badge}>
				<Text style={styles.badgeText}>Post #{id ?? "—"}</Text>
			</View>

			<Text style={styles.title}>{title ?? "Untitled post"}</Text>

			<View style={styles.divider} />

			<Text style={styles.body}>{body ?? "No content available."}</Text>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F2F5F9",
	},
	content: {
		padding: 20,
		paddingBottom: 40,
	},
	badge: {
		alignSelf: "flex-start",
		backgroundColor: "#208AEF",
		paddingHorizontal: 12,
		paddingVertical: 5,
		borderRadius: 14,
		marginBottom: 14,
	},
	badgeText: {
		color: "#FFFFFF",
		fontSize: 12,
		fontWeight: "700",
		letterSpacing: 0.5,
	},
	title: {
		fontSize: 24,
		fontWeight: "800",
		color: "#10233F",
		lineHeight: 31,
	},
	divider: {
		height: StyleSheet.hairlineWidth,
		backgroundColor: "#D7DEE8",
		marginVertical: 18,
	},
	body: {
		fontSize: 16,
		lineHeight: 26,
		color: "#33415C",
	},
});
