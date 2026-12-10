import forecastJson from "../../assets/forecast-example.json";
import { Forecast, TimelineValues } from "../models/forecast";

export const MockForecast = forecastJson as unknown as Forecast;

export const MockDate = new Date(2025, 10, 10, 2);

export const MockDailyForecastTimelineValues = {
  time: MockDate.toString(),
  values: {
    temperatureMax: "20",
    temperatureMin: "10",
    temperatureApparentMax: "22",
    temperatureApparentMin: "11",
    weatherCodeMax: "1000",
    weatherCodeMin: "1000",
  } as Record<string, string>,
} as TimelineValues;

export const MockHourlyForecastTimelineValues = {
  time: MockDate.toString(),
  values: {
    temperature: "15",
    temperatureApparent: "15",
    weatherCode: "1000",
  } as Record<string, string>,
} as TimelineValues;
