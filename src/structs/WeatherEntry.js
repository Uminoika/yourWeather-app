

export default class WeatherEntry {
	#time = null;
	#temperature = 0;
	#apparentTemperature = 0;
	#rain = 0;
	#humidity = 0;
	#windSpeed = 0;
	#windDirection = 0;

	constructor(time, temperature, apparentTemperature, rain, humidity, windSpeed, windDir) {
		if(typeof(time) !== "object" || !(time instanceof Date)) throw new TypeError("time must be an instanceof Date");
		if(typeof(temperature) !== "number") throw new TypeError("temperature must be a number");
		if(typeof(apparentTemperature) !== "number") throw new TypeError("apparentTemperature must be a number");
		if(typeof(rain) !== "number") throw new TypeError("rain must be a number");
		if(typeof(humidity) !== "number") throw new TypeError("humidity must be a number");
		if(typeof(windSpeed) !== "number") throw new TypeError("windSpeed must be a number");
		if(typeof(windDir) !== "number") throw new TypeError("windDir must be a number");

		this.#time = time;
		this.#temperature = temperature;
		this.#apparentTemperature = apparentTemperature;
		this.#rain = rain;
		this.#humidity = humidity;
		this.#windSpeed = windSpeed;
		this.#windDirection = windDir;
	}

	get time() { return this.#time; }
	get temperature() { return this.#temperature; }
	get apparentTemperature() { return this.#apparentTemperature; }
	get rain() { return this.#rain; }
	get humidity() { return this.#humidity; }
	get windSpeed() { return this.#windSpeed; }
	get windDirection() { return this.#windDirection; }
}