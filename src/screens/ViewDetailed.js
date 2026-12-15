import { useEffect, useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import { useWeather } from "../context/WeatherContext";

function toDayKey(date) {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

export default function ViewDetailed() {
	const route = useRoute();
	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		if (!weather?.length) {
			fetchWeather();
		}
	}, []);

	const targetDayKey =
		route.params?.dayKey ?? (weather?.[0]?.time ? toDayKey(weather[0].time) : null);

	const hourlyForDay = useMemo(() => {
		if (!Array.isArray(weather) || !targetDayKey) return [];
		return weather.filter((entry) => toDayKey(entry.time) === targetDayKey);
	}, [weather, targetDayKey]);

	const headingText = hourlyForDay[0]?.time
		? hourlyForDay[0].time.toLocaleDateString("en-CA", {
				weekday: "long",
				month: "long",
				day: "numeric",
			})
		: "Hourly Forecast";

	return (
		<SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
			<Text style={styles.header}>{headingText}</Text>

			<FlatList
				data={hourlyForDay}
				keyExtractor={(item, index) => `${item.time.getTime()}-${index}`}
				contentContainerStyle={styles.listContent}
				ListEmptyComponent={
					<Text style={styles.emptyText}>No hourly data available for this day.</Text>
				}
				ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
				renderItem={({ item }) => (
					<View style={styles.hourCard}>
						<View style={styles.hourRow}>
							<Text style={styles.hourTime}>
								{item.time.toLocaleTimeString("en-CA", {
									hour: "2-digit",
									minute: "2-digit",
								})}
							</Text>
							<Text style={styles.hourTemp}>{item.temperature}°C</Text>
						</View>
						<Text style={styles.hourMeta}>
							Feels like {item.apparentTemperature}°C · Humidity {item.humidity}%
						</Text>
						<Text style={styles.hourMeta}>
							Rain {item.rain} mm · Wind {item.windSpeed} km/h ({item.windDirection}°)
						</Text>
					</View>
				)}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#0d1048",
	},
	header: {
		fontSize: 22,
		fontWeight: "bold",
		color: "white",
		textAlign: "center",
		marginTop: 12,
		marginBottom: 4,
		paddingHorizontal: 12,
	},
	listContent: {
		paddingVertical: 10,
	},
	hourCard: {
		backgroundColor: "#2b4bcb",
		borderColor: "#59bcff",
		borderWidth: 2,
		borderRadius: 8,
		padding: 12,
		width: "94%",
		alignSelf: "center",
	},
	hourRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	hourTime: {
		fontSize: 17,
		fontWeight: "bold",
		color: "white",
	},
	hourTemp: {
		fontSize: 20,
		fontWeight: "bold",
		color: "#e0f2fe",
	},
	hourMeta: {
		fontSize: 14,
		color: "white",
		marginTop: 4,
	},
	emptyText: {
		color: "white",
		fontSize: 16,
		textAlign: "center",
		marginTop: 24,
	},
});