import { Component, input, ChangeDetectionStrategy } from "@angular/core";
import { TuiCardLarge, TuiHeader } from "@taiga-ui/layout";
import { TuiIcon } from "@taiga-ui/core";
import { TimelineValues } from "../models/forecast";
import { ForecastTile } from "../shared/forecast-tile/forecast-tile";

@Component({
  selector: "app-six-day-forecast",
  imports: [TuiCardLarge, TuiHeader, TuiIcon, ForecastTile],
  templateUrl: "./six-day-forecast.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./six-day-forecast.scss",
})
export class SixDayForecast {
  dailyForecasts = input.required<TimelineValues[]>();
}
