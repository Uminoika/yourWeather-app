import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home';
import ViewLong from './screens/ViewLong';
import ViewDetailed from './screens/ViewDetailed';
import { WeatherProvider } from './context/WeatherContext';

const Stack = createNativeStackNavigator();

export default function App() {
	return <WeatherProvider>
		<NavigationContainer>
			<Stack.Navigator initialRouteName='Home'>
				<Stack.Screen name='Home' component={Home} />
				<Stack.Screen name='ViewLong' component={ViewLong} options={{ headerTitle: "Forecast" }} />
				<Stack.Screen name='ViewDetailed' component={ViewDetailed} options={{ headerTitle: "Details" }} />
			</Stack.Navigator>
		</NavigationContainer>
	</WeatherProvider>
}
