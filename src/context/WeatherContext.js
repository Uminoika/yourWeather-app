import { createContext, useContext, useState } from "react";
import axios from "axios";
import WeatherEntry from "../structs/WeatherEntry";

const WeatherContext = createContext(null);

export function WeatherProvider({children}) {
	const [ weather, setWeather ] = useState([]);

	const fetchWeather = () => {
		axios.get(
			"https://api.open-meteo.com/v1/forecast" +
			"?latitude=52.52" +
			"&longitude=13.41" +
			"&hourly=temperature_2m,rain,relative_humidity_2m,apparent_temperature,wind_direction_10m,wind_speed_10m" +
			"&forecast_days=16"
		).then(res => {
			const WeatherEntries = [];

			const {
				apparent_temperature,
				rain,
				relative_humidity_2m,
				temperature_2m,
				time,
				wind_direction_10m,
				wind_speed_10m
			} = res.data["hourly"];

			for(let idx = 0; idx < apparent_temperature.length; idx++) {
				WeatherEntries[WeatherEntries.length] = new WeatherEntry(
					new Date(time[idx]),
					temperature_2m[idx],
					apparent_temperature[idx],
					rain[idx],
					relative_humidity_2m[idx],
					wind_speed_10m[idx],
					wind_direction_10m[idx]
				);
			}

			setWeather(WeatherEntries);
		}).catch(err => {
			console.error(err);
		})
	};

	return <WeatherContext value={{ weather, fetchWeather }}>
		{children}
	</WeatherContext>
}

export function useWeather() {
	return useContext(WeatherContext);
}
