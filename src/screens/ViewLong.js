import { useNavigation } from "@react-navigation/native";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeather } from "../context/WeatherContext";
import { useEffect } from "react";

export default function ViewLong() {
	const navigation = useNavigation();
	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		fetchWeather();
	}, []);

	return <SafeAreaView edges={[ "left", "right", "bottom" ]}>
		<FlatList data={weather} renderItem={({ index }) => {
			return <View>					
				<TouchableOpacity onPress={() => {
					navigation.navigate("ViewDetailed", weather[index]);
				}}>
					<Text>{weather[index].temperature}</Text>
				</TouchableOpacity>
			</View>
		}} />
	</SafeAreaView>
}
