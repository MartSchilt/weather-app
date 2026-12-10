import { HttpErrorResponse } from "@angular/common/http";
import { Component, computed, input, ChangeDetectionStrategy } from "@angular/core";
import { TuiCardLarge, TuiHeader } from "@taiga-ui/layout";
import { TuiIcon } from "@taiga-ui/core";

@Component({
  selector: "app-error-card",
  imports: [TuiCardLarge, TuiHeader, TuiIcon],
  templateUrl: "./error-card.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./error-card.scss",
})
export class ErrorCard {
  public error = input<unknown>(undefined);
  public errorMessage = computed(() => {
    const error = this.error();

    if (error instanceof Error || error instanceof HttpErrorResponse) {
      return error.message;
    } else {
      return "An error occurred";
    }
  });
}
