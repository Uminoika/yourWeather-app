import { useNavigation, useRoute } from "@react-navigation/native";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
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
		renderItem={({ item, index }) => {
			return <View>
				<TouchableOpacity onPress={() => {
					navigation.navigate("ViewDetailed", weather[index]);
				}}>
					<Text>{item.time.toDateString()}</Text>
					<Text>{item.temperature}°C</Text>
				</TouchableOpacity>
			</View>
		}} 
		/>
	</SafeAreaView>
}
