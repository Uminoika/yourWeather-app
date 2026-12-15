import { useEffect, useMemo } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useWeather } from "../context/WeatherContext";

function toDayKey(date) {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function summarizeDay(entries, dayIndex) {
	const firstDate = entries[0].time;
	const dayLabel =
		dayIndex === 0
			? `Today · ${firstDate.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" })}`
			: firstDate.toLocaleDateString("en-CA", { weekday: "long", month: "short", day: "numeric" });

	const avgTemp =
		entries.reduce((sum, item) => sum + item.temperature, 0) / entries.length;
	const totalRain = entries.reduce((sum, item) => sum + item.rain, 0);
	const avgHumidity =
		entries.reduce((sum, item) => sum + item.humidity, 0) / entries.length;

	let condition = "Cloudy / Clear";
	if (totalRain > 0.5) {
		condition = `Rainy (${totalRain.toFixed(1)} mm)`;
	} else if (totalRain > 0) {
		condition = "Light Rain";
	} else if (avgTemp <= 0 && avgHumidity >= 80) {
		condition = "Cold / Snow Risk";
	} else if (avgHumidity >= 80) {
		condition = "Humid / Overcast";
	}

	return {
		dayKey: toDayKey(firstDate),
		dayLabel,
		avgTemp: Number(avgTemp.toFixed(1)),
		condition,
	};
}

export default function ViewDate() {
	const navigation = useNavigation();
	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		if (!weather?.length) {
			fetchWeather();
		}
	}, []);

	const sevenDaySummary = useMemo(() => {
		if (!Array.isArray(weather) || weather.length === 0) return [];

		const grouped = new Map();
		for (const entry of weather) {
			const key = toDayKey(entry.time);
			if (!grouped.has(key)) {
				grouped.set(key, []);
			}
			grouped.get(key).push(entry);
		}

		return Array.from(grouped.values())
			.slice(0, 7)
			.map((dayEntries, index) => summarizeDay(dayEntries, index));
	}, [weather]);

	return (
		<SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
			<FlatList
				data={sevenDaySummary}
				keyExtractor={(item) => item.dayKey}
				contentContainerStyle={styles.listContent}
				ListEmptyComponent={
					<Text style={styles.emptyText}>Loading 7-day Calgary forecast...</Text>
				}
				ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
				renderItem={({ item }) => (
					<TouchableOpacity
						style={styles.viewEntry}
						onPress={() => {
							navigation.navigate("ViewDetailed", { dayKey: item.dayKey });
						}}
					>
						<View style={styles.rowTop}>
							<Text style={styles.txtDate}>{item.dayLabel}</Text>
							<Text style={styles.txtTemperature}>Avg {item.avgTemp}°C</Text>
						</View>
						<Text style={styles.txtCondition}>{item.condition}</Text>
					</TouchableOpacity>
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
	listContent: {
		paddingVertical: 12,
	},
	viewEntry: {
		borderColor: "#59bcff",
		backgroundColor: "#2b4bcb",
		borderRadius: 8,
		borderWidth: 2,
		padding: 12,
		width: "94%",
		alignSelf: "center",
	},
	rowTop: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	txtDate: {
		fontSize: 17,
		color: "white",
		fontWeight: "bold",
	},
	txtTemperature: {
		fontSize: 18,
		color: "#e0f2fe",
		fontWeight: "bold",
	},
	txtCondition: {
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