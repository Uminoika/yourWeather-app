import { createContext, useContext, useState } from "react";
import axios from "axios";
import WeatherEntry from "../structs/WeatherEntry";

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
	const [weather, setWeather] = useState();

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

			//"Temperature must be a number temp fix"
			for (let idx = 0; idx < apparent_temperature.length; idx++) {
				const temp = temperature_2m[idx];
				if (typeof temp !== "number" || Number.isNaN(temp)) {
					continue;
				}

				WeatherEntries.push(
					new WeatherEntry(
						new Date(time[idx]),
						temp,
						typeof apparent_temperature[idx] === "number" ? apparent_temperature[idx] : temp,
						typeof rain[idx] === "number" ? rain[idx] : 0,
						typeof relative_humidity_2m[idx] === "number" ? relative_humidity_2m[idx] : 0,
						typeof wind_speed_10m[idx] === "number" ? wind_speed_10m[idx] : 0,
						typeof wind_direction_10m[idx] === "number" ? wind_direction_10m[idx] : 0
					)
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
