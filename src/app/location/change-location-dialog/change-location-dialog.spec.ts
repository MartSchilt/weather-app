import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ChangeLocationDialog } from "./change-location-dialog";
import { describe, beforeEach, it, expect } from "vitest";
import { POLYMORPHEUS_CONTEXT } from "@taiga-ui/polymorpheus";

describe("ChangeLocationDialog", () => {
  let component: ChangeLocationDialog;
  let fixture: ComponentFixture<ChangeLocationDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeLocationDialog],
      providers: [
        {
          provide: POLYMORPHEUS_CONTEXT,
          useValue: {},
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeLocationDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
