import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { Location } from "./location";
import { describe, beforeEach, it, expect, vi, Mock } from "vitest";
import { TuiDialogService } from "@taiga-ui/core/portals/dialog";

describe("Location", () => {
  let component: Location;
  let fixture: ComponentFixture<Location>;
  let tuiDialogServiceMock: { open: Mock };

  beforeEach(async () => {
    tuiDialogServiceMock = { open: vi.fn(() => of("")) };

    await TestBed.configureTestingModule({
      imports: [Location],
      providers: [
        {
          provide: TuiDialogService,
          useValue: tuiDialogServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Location);
    component = fixture.componentInstance;
    fixture.componentRef.setInput("location", "Zwolle");
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should open the dialog on edit click", () => {
    component.editLocationClick();

    expect(tuiDialogServiceMock.open).toHaveBeenCalled();
  });

  it("should emit the location on dialog close", () => {
    vi.spyOn(component.locationChange, "emit");
    const location = "Hattem";
    tuiDialogServiceMock.open.mockReturnValue(of(location));

    component.editLocationClick();

    expect(component.locationChange.emit).toHaveBeenCalledWith(location);
  });
});
