import { useNavigation } from "@react-navigation/native";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeather } from "../context/WeatherContext";
import { useEffect } from "react";

const serializeEntry = (entry) => {
	if (!entry) return null;
	if (typeof entry.toPlain === "function") {
		return entry.toPlain();
	}

	const timeValue =
		entry.time instanceof Date ? entry.time.toISOString() : entry.time;

	return {
		time: timeValue,
		temperature: entry.temperature,
		apparentTemperature: entry.apparentTemperature,
		rain: entry.rain,
		humidity: entry.humidity,
		windSpeed: entry.windSpeed,
		windDirection: entry.windDirection,
	};
};

function formatHour(date) {
	const parsed = date instanceof Date ? date : new Date(date);
	if (Number.isNaN(parsed.getTime())) {
		return "Invalid time";
	}
	return parsed.toLocaleString([], {
		weekday: "short",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function ViewLong() {
	const navigation = useNavigation();
	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		fetchWeather();
	}, []);

	const entries = weather ?? [];

	return <SafeAreaView edges={["left", "right", "bottom"]}>
		<FlatList data={entries} keyExtractor={(item, index) => `${item.time.getTime()}-${index}`} renderItem={({ item }) => {
			return( <View>
				<TouchableOpacity onPress={() =>
					navigation.navigate("ViewDetailed", {
						entry: serializeEntry(item),
					})}>
					<Text>{formatHour(item.time)}</Text>
					<Text>Feels like {item.apparentTemperature}°C · Rain {item.rain} mm</Text>
					<Text>{item.temperature}°C</Text>
				</TouchableOpacity>
			</View>
			);	
	}} />
	</SafeAreaView>
}
