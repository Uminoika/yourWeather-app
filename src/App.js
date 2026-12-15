import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home';
import ViewDate from './screens/ViewDate';
import ViewDetailed from './screens/ViewDetailed';
import { WeatherProvider } from './context/WeatherContext';
import WallPong from './screens/WallPong';

const Stack = createNativeStackNavigator();

export default function App() {
	return <WeatherProvider>
		<NavigationContainer>
			<Stack.Navigator initialRouteName='Home'>
				<Stack.Screen name='Home' component={Home} />
				<Stack.Screen name='ViewDate' component={ViewDate} options={{ headerTitle: "Forecast" }} />
				<Stack.Screen name='ViewDetailed' component={ViewDetailed} options={{ headerTitle: "Details" }} />
				<Stack.Screen name="WallPong" component={WallPong} options={{ title: "Wall Pong" }} />
			</Stack.Navigator>
		</NavigationContainer>
	</WeatherProvider>
}
