import { createContext, useContext, useState } from "react";
import axios from "axios";
import WeatherEntry from "../structs/WeatherEntry";

const WeatherContext = createContext(null);

export const CALGARY_LOCATION = {
	name: "Calgary, AB",
	latitude: 51.0478,
	longitude: -114.069,
};

export function WeatherProvider({ children }) {
	const [weather, setWeather] = useState([]);
	const [currentWeather, setCurrentWeather] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchWeather = async (
		latitude = CALGARY_LOCATION.latitude,
		longitude = CALGARY_LOCATION.longitude
	) => {
		setLoading(true);
		setError(null);

		try {
			const res = await axios.get("https://api.open-meteo.com/v1/forecast", {
				params: {
					latitude,
					longitude,
					timezone: "America/Edmonton",
					forecast_days: 7,
					current:
						"temperature_2m,apparent_temperature,rain,relative_humidity_2m,wind_speed_10m,wind_direction_10m",
					hourly:
						"temperature_2m,rain,relative_humidity_2m,apparent_temperature,wind_direction_10m,wind_speed_10m",
				},
			});

			const curr = res.data?.current;
			if (curr && typeof curr.temperature_2m === "number") {
				setCurrentWeather(
					new WeatherEntry(
						new Date(curr.time),
						curr.temperature_2m,
						typeof curr.apparent_temperature === "number"
							? curr.apparent_temperature
							: curr.temperature_2m,
						typeof curr.rain === "number" ? curr.rain : 0,
						typeof curr.relative_humidity_2m === "number" ? curr.relative_humidity_2m : 0,
						typeof curr.wind_speed_10m === "number" ? curr.wind_speed_10m : 0,
						typeof curr.wind_direction_10m === "number" ? curr.wind_direction_10m : 0
					)
				);
			}

			const hourly = res.data?.hourly;
			if (!hourly?.time?.length || !hourly?.temperature_2m?.length) {
				setWeather([]);
				return [];
			}

			const entries = [];
			for (let idx = 0; idx < hourly.time.length; idx++) {
				const temp = hourly.temperature_2m[idx];
				if (typeof temp !== "number" || Number.isNaN(temp)) {
					continue;
				}

				entries.push(
					new WeatherEntry(
						new Date(hourly.time[idx]),
						temp,
						typeof hourly.apparent_temperature?.[idx] === "number"
							? hourly.apparent_temperature[idx]
							: temp,
						typeof hourly.rain?.[idx] === "number" ? hourly.rain[idx] : 0,
						typeof hourly.relative_humidity_2m?.[idx] === "number"
							? hourly.relative_humidity_2m[idx]
							: 0,
						typeof hourly.wind_speed_10m?.[idx] === "number"
							? hourly.wind_speed_10m[idx]
							: 0,
						typeof hourly.wind_direction_10m?.[idx] === "number"
							? hourly.wind_direction_10m[idx]
							: 0
					)
				);
			}

			setWeather(entries);
			return entries;
		} catch (err) {
			console.error(err);
			setError(err);
			return [];
		} finally {
			setLoading(false);
		}
	};

	return (
		<WeatherContext
			value={{
				location: CALGARY_LOCATION,
				weather,
				currentWeather,
				loading,
				error,
				fetchWeather,
			}}
		>
			{children}
		</WeatherContext>
	);
}

export function useWeather() {
	return useContext(WeatherContext);
}