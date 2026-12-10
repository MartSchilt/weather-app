import { Component, computed, input, ChangeDetectionStrategy } from "@angular/core";
import { TuiIcon } from "@taiga-ui/core";
import { TimelineValues } from "../models/forecast";
import { getWeatherIcon, getWeatherName } from "../utils/weather-code-helper";

@Component({
  selector: "app-current-forecast",
  imports: [TuiIcon],
  templateUrl: "./current-forecast.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./current-forecast.scss",
})
export class CurrentForecast {
  public currentDayForecast = input.required<TimelineValues>();
  public currentHourForecast = input.required<TimelineValues>();

  public weatherCode = computed(() => this.currentHourForecast().values["weatherCode"]);
  public currentTemperature = computed(() => this.currentHourForecast().values["temperature"]);
  public currentTemperatureApparent = computed(
    () => this.currentHourForecast().values["temperatureApparent"],
  );
  public precipitation = computed(
    () => this.currentDayForecast().values["precipitationProbabilityMax"],
  );
  public maxTemperature = computed(() => this.currentDayForecast().values["temperatureMax"]);
  public minTemperature = computed(() => this.currentDayForecast().values["temperatureMin"]);

  public getWeatherName = getWeatherName;

  public getWeatherIcon() {
    return `assets/icons/${getWeatherIcon(this.weatherCode())}.svg`;
  }
}
