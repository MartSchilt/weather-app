import { Component, inject, input, output, ChangeDetectionStrategy, model } from "@angular/core";
import { TuiDialogService, TuiButton, TuiDataList, TuiDropdown } from "@taiga-ui/core";
import { ChangeLocationDialog } from "./change-location-dialog/change-location-dialog";
import { PolymorpheusComponent } from "@taiga-ui/polymorpheus";

@Component({
  selector: "app-location",
  imports: [TuiButton, TuiDataList, TuiDropdown],
  templateUrl: "./location.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./location.scss",
})
export class Location {
  public location = input.required<string>();
  public refreshClick = output();
  public locationChange = output<string>();

  private readonly dialog = inject(TuiDialogService);

  protected open = model(false);

  editLocationClick() {
    this.dialog
      .open<string>(new PolymorpheusComponent(ChangeLocationDialog), {
        label: "Change location",
        size: "s",
        data: this.location(),
      })
      .subscribe((result) => this.locationChange.emit(result));
  }
}
