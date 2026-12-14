import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeather } from "../context/WeatherContext";
import { useEffect } from "react";

export default function Home() {
	const navigation = useNavigation();

	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		fetchWeather();
	}, []);

	return <SafeAreaView edges={[ "bottom", "left", "right" ]}>
		<TouchableOpacity onPress={() => {
			navigation.navigate("ViewDate", { date: new Date().toDateString() });
		}}>
			<Text>Show Forecast</Text>
		</TouchableOpacity>
	</SafeAreaView>
}