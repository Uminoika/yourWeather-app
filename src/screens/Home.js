import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
	const navigation = useNavigation();

	return (
		<SafeAreaView edges={["bottom", "left", "right"]} style={styles.container} >
			<TouchableOpacity style={styles.weatherButton} onPress={() => {
					navigation.navigate("ViewLong");
			}}>
				<Text style={styles.weatherButtonText}>Show Forecast</Text>
			</TouchableOpacity>

			<TouchableOpacity
				style={styles.pongButton}
				onPress={() => {
					navigation.navigate("WallPong");
				}}
			>
				<Text style={styles.pongButtonText}>Wall Pong</Text>
			</TouchableOpacity>
		</SafeAreaView>
	);
}

//Play my new game flying gorilla on the app store, flying gorilla play it on the appstore.
const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
	},
	weatherButton: {
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 8,
		backgroundColor: "#2563eb",
	},
	weatherButtonText: {
		color: "#ffffff",
		fontSize: 16,
		fontWeight: "600",
	},
	pongButton: {
		position: "absolute",
		bottom: 24,
		right: 24,
		paddingHorizontal: 18,
		paddingVertical: 12,
		borderRadius: 999,
		backgroundColor: "#0f172a",
	},
	pongButtonText: {
		color: "#38bdf8",
		fontSize: 14,
		fontWeight: "700",
	},
});