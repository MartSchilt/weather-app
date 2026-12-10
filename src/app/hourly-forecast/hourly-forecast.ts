import { Component, computed, input, ChangeDetectionStrategy } from "@angular/core";
import { TuiCardLarge, TuiHeader } from "@taiga-ui/layout";
import { TuiIcon } from "@taiga-ui/core";
import { TimelineValues } from "../models/forecast";
import { ForecastTile } from "../shared/forecast-tile/forecast-tile";

@Component({
  selector: "app-hourly-forecast",
  imports: [TuiCardLarge, TuiHeader, TuiIcon, ForecastTile],
  templateUrl: "./hourly-forecast.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./hourly-forecast.scss",
})
export class HourlyForecast {
  hourlyForecasts = input.required<TimelineValues[]>();
  hourlyForecastsThisDay = computed(() => this.hourlyForecasts().slice(0, 24));
}
