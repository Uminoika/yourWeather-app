import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";

export default function ViewDetailed() {
	const route = useRoute();
	const entry = route.params?.entry;

	if (!entry) {
		return (
			<SafeAreaView edges={["left", "right", "bottom"]}>
				<Text>No weather entry selected.</Text>
			</SafeAreaView>
		);
	}

	const dateLabel = new Date(entry.time).toLocaleString([], {
		weekday: "long",
		month: "long",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});

	return (
		<SafeAreaView edges={["left", "right", "bottom"]}>
			<Text>{dateLabel}</Text>
			<Text>{entry.temperature}°C</Text>

			<View>
				<Text>Feels Like: {entry.apparentTemperature}°C</Text>
				<Text>Rain: {entry.rain} mm</Text>
				<Text>Humidity: {entry.humidity}%</Text>
				<Text>Wind Speed: {entry.windSpeed} km/h</Text>
				<Text>Wind Direction: {entry.windDirection}°</Text>
			</View>
		</SafeAreaView>
	);
}
