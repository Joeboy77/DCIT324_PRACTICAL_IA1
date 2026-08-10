import { Tabs } from "expo-router";
import { StyleSheet, Text } from "react-native";


export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: "#208AEF",
				tabBarInactiveTintColor: "#8E99A6",
				tabBarLabelStyle: styles.label,
				tabBarStyle: styles.tabBar,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					// tabBarIcon: ({ size }) => (
					
					// ),
				}}
			/>
			<Tabs.Screen
				name="about"
				options={{
					title: "About",
					// tabBarIcon: ({ size }) => (
					// ),
				}}
			/>
		</Tabs>
	);
}

const styles = StyleSheet.create({
	tabBar: {
		backgroundColor: "#FFFFFF",
		borderTopColor: "#E3E8EF",
		borderTopWidth: StyleSheet.hairlineWidth,
	},
	label: {
		fontWeight: "600",
		fontSize: 11,
	},
	icon: {
		lineHeight: 24,
	},
});
