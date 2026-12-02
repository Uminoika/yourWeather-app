import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ViewDetailed() {
	return <SafeAreaView edges={[ "left", "right", "bottom" ]}>
		<Text>ViewDetailed</Text>
	</SafeAreaView>
}
