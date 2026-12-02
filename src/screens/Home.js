import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
	const navigation = useNavigation();

	return <SafeAreaView edges={[ "bottom", "left", "right" ]}>
		<TouchableOpacity onPress={() => {
			navigation.navigate("ViewLong");
		}}>
			<Text>Show Forecast</Text>
		</TouchableOpacity>
	</SafeAreaView>
}