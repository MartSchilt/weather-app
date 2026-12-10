import { provideHttpClient, withXhr } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { MatSnackBar } from "@angular/material/snack-bar";
import { of, throwError } from "rxjs";
import { Home } from "./home";
import { TomorrowService } from "./../../services/tomorrow-service";
import { MockForecast } from "./../../utils/spec-helper";
import { describe, beforeEach, it, expect, vi, Mock } from "vitest";

describe("Home", () => {
  let home: Home;
  let fixture: ComponentFixture<Home>;
  let tomorrowServiceMock: { getForecast: Mock };
  let snackBarMock: { open: Mock };

  beforeEach(async () => {
    tomorrowServiceMock = { getForecast: vi.fn(() => of(MockForecast)) };
    snackBarMock = { open: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        { provide: TomorrowService, useValue: tomorrowServiceMock },
        { provide: MatSnackBar, useValue: snackBarMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    home = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the app", () => {
    expect(home).toBeTruthy();
  });

  it("should be able to get the Forecasts from the tomorrow service", () => {
    home.loading.set(true);

    home.getForecast();

    expect(tomorrowServiceMock.getForecast).toHaveBeenCalled();
    expect(home.loading()).toBeFalsy();
  });

  it("should be able to handle errors thrown by the tomorrow service", () => {
    const error = new Error("This is a test");
    home.loading.set(true);
    tomorrowServiceMock.getForecast.mockReturnValue(throwError(() => error));

    home.getForecast();

    expect(tomorrowServiceMock.getForecast).toHaveBeenCalled();
    expect(home.loading()).toBeFalsy();
    expect(home.error()).toEqual(error);
  });

  it("should be able to change the location", () => {
    const location = "Hattem";

    home.locationChange(location);

    expect(tomorrowServiceMock.getForecast).toHaveBeenLastCalledWith(location);
    expect(home.loading()).toBeFalsy();
  });
});
