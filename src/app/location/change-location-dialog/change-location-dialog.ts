import { Component, model, ChangeDetectionStrategy } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TuiButton, TuiDialogContext, TuiInput } from "@taiga-ui/core";
import { injectContext } from "@taiga-ui/polymorpheus";
import { TuiForm } from "@taiga-ui/layout";
import { TuiAutoFocus } from "@taiga-ui/cdk";

@Component({
  imports: [FormsModule, TuiButton, TuiAutoFocus, TuiButton, TuiForm, TuiInput],
  selector: "app-change-location-dialog",
  templateUrl: "./change-location-dialog.html",
  styleUrl: "./change-location-dialog.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { "(submit.prevent)": "context.completeWith(location())" },
})
export class ChangeLocationDialog {
  readonly context = injectContext<TuiDialogContext<ChangeLocationDialog>>();
  readonly location = model(this.context.data as any);
}
