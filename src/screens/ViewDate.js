import { useNavigation, useRoute } from "@react-navigation/native";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeather } from "../context/WeatherContext";
import { useEffect } from "react";

export default function ViewDate() {
	const navigation = useNavigation();
	const route = useRoute();
	const { weather } = useWeather();

	if(
		typeof(route.params) == "undefined" ||
		typeof(route.params.date) == "undefined"
	) throw new TypeError("DailyView needs params.date to be a string (Date)");
	const { date } = route.params;
	if(typeof(date) !== "string") throw new TypeError("DailyView needs params.date to be a string (Date)");
	const dateProcessed = new Date(date);

	return <SafeAreaView edges={[ "left", "right", "bottom" ]}>
		<FlatList
		data={weather.filter(entry => {
			return entry.time.getUTCDate() == dateProcessed.getUTCDate() &&
				entry.time.getUTCMonth() == dateProcessed.getUTCMonth();
		})}
		ItemSeparatorComponent={() => <View style={{ height: 5 }} />}
		renderItem={({ item, index }) => {
			return <View style={styles.viewEntry}>
				<TouchableOpacity onPress={() => {
					navigation.navigate("ViewDetailed", weather[index]);
				}}>
					<Text style={styles.txtTemperature}>{item.temperature}°C</Text>
					<Text style={styles.txtDate}>{item.time.toLocaleString("en-US")}</Text>
				</TouchableOpacity>
			</View>
		}} 
		/>
	</SafeAreaView>
}

const styles = StyleSheet.create({
	viewEntry: {
		borderColor: "#0099ff",
		backgroundColor: "#0099ff",
		borderRadius: 5,
		borderWidth: 5,

		width: "95%",
		left: "2.5%"
	},
	txtDate: {
		fontSize: 15,
		color: "white",
		textAlign: "center"
	},
	txtTemperature: {
		fontSize: 20,
		color: "white",
		textAlign: "center"
	}
});
