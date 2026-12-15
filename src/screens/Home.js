import { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useWeather } from "../context/WeatherContext";

function getConditionLabel(entry) {
	if (!entry) return "Loading...";
	if (entry.rain > 0) return "Rainy";
	if (entry.temperature <= 0 && entry.humidity >= 80) return "Cold / Snow Risk";
	if (entry.humidity >= 80) return "Humid / Overcast";
	return "Cloudy / Clear";
}

export default function Home() {
	const navigation = useNavigation();
	const { location, weather, currentWeather, loading, fetchWeather } = useWeather();

	useEffect(() => {
		if (!weather?.length) {
			fetchWeather();
		}
	}, []);

	const active = currentWeather ?? weather?.[0] ?? null;
	const tempLabel = active ? `${Math.round(active.temperature)}°C` : "--°C";
	const conditionLabel = getConditionLabel(active);
	const detailsSummary = active
		? `Feels like ${Math.round(active.apparentTemperature)}°C · Wind ${Math.round(active.windSpeed)} km/h · Humidity ${Math.round(active.humidity)}%`
		: loading
			? "Fetching Calgary weather..."
			: "No weather data";

	return (
		<SafeAreaView style={styles.containerStyle} edges={["bottom", "left", "right"]}>
			<Text style={styles.nameStyle}>{location?.name ?? "Calgary, AB"}</Text>
			<Text style={styles.titleStyle}>{tempLabel}</Text>
			<MaterialCommunityIcons
				style={styles.symbolStyle}
				name={active?.rain > 0 ? "weather-rainy" : "weather-partly-cloudy"}
				color="white"
			/>
			<Text style={styles.conditionStyle}>{conditionLabel}</Text>
			<Text style={styles.textstyle}>{detailsSummary}</Text>

			<View style={styles.buttons}>
				<TouchableOpacity
					style={styles.buttonStyle}
					onPress={() => {
						navigation.navigate("ViewDate");
					}}
				>
					<Text style={styles.buttonText}>Forecast</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	containerStyle: {
		...StyleSheet.absoluteFill,
		backgroundColor: "#0d1048",
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 16,
	},
	buttonStyle: {
		borderColor: "#59bcff",
		backgroundColor: "#2b4bcb",
		borderRadius: 5,
		borderWidth: 2,
		marginTop: 20,
		paddingVertical: 10,
		paddingHorizontal: 24,
		minWidth: 180,
	},
	buttonText: {
		color: "#fff",
		fontSize: 26,
		textAlign: "center",
		fontWeight: "bold",
	},
	buttons: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
	},
	titleStyle: {
		fontSize: 54,
		color: "white",
		fontWeight: "bold",
	},
	nameStyle: {
		fontSize: 30,
		color: "white",
		fontWeight: "bold",
		marginBottom: 4,
	},
	conditionStyle: {
		fontSize: 22,
		color: "#bae6fd",
		fontWeight: "600",
		marginBottom: 4,
	},
	textstyle: {
		fontSize: 15,
		color: "white",
		textAlign: "center",
	},
	symbolStyle: {
		fontSize: 130,
		color: "white",
		marginVertical: 4,
	},
});
