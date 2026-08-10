import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FEATURES = [
	"Fetches live posts from the JSONPlaceholder API",
	"Browse the latest campus news on the Home tab",
	"Tap any story to read the full article",
	"Built with React Native & Expo",
	"Stack + Tab navigation with parameter passing",
];

export default function AboutScreen() {
	return (
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<ScrollView contentContainerStyle={styles.content}>
				<Text style={styles.title}>About Campus News</Text>

				<View style={styles.card}>
					<Text style={styles.cardHeading}>What is Campus News?</Text>
					<Text style={styles.cardBody}>
						Campus News is a simple mobile application that shows the latest
						posts from a public API and lets you read the full details of any
						story.
					</Text>
				</View>

				<View style={styles.card}>
					<Text style={styles.cardHeading}> Features</Text>
					{FEATURES.map((feature) => (
						<View key={feature} style={styles.featureRow}>
							<Text style={styles.featureBullet}>✓</Text>
							<Text style={styles.featureText}>{feature}</Text>
						</View>
					))}
				</View>

				<View style={styles.card}>
					<Text style={styles.cardHeading}> Data source</Text>
					<Text style={styles.cardBody}>
						News data is fetched from the JSONPlaceholder API:
					</Text>
					<Text style={styles.apiUrl}>
						https://jsonplaceholder.typicode.com/posts
					</Text>
				</View>

				<Text style={styles.footer}>Campus News</Text>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: "#F2F5F9",
	},
	content: {
		padding: 20,
		paddingBottom: 40,
	},
	title: {
		fontSize: 26,
		fontWeight: "800",
		color: "#10233F",
		marginBottom: 16,
	},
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
	cardHeading: {
		fontSize: 16,
		fontWeight: "700",
		color: "#10233F",
		marginBottom: 8,
	},
	cardBody: {
		fontSize: 14,
		lineHeight: 22,
		color: "#33415C",
	},
	featureRow: {
		flexDirection: "row",
		alignItems: "flex-start",
		marginBottom: 8,
	},
	featureBullet: {
		color: "#208AEF",
		fontWeight: "800",
		marginRight: 8,
		fontSize: 14,
	},
	featureText: {
		flex: 1,
		fontSize: 14,
		lineHeight: 20,
		color: "#33415C",
	},
	apiUrl: {
		marginTop: 8,
		fontSize: 13,
		fontFamily: "monospace",
		color: "#208AEF",
	},
	footer: {
		textAlign: "center",
		marginTop: 10,
		fontSize: 13,
		color: "#8E99A6",
	},
});
