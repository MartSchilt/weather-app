import { ComponentFixture, TestBed } from "@angular/core/testing";
import { App } from "./app";
import { describe, beforeEach, it, expect } from "vitest";
import { provideTaiga } from "@taiga-ui/core";
import { provideRouter } from "@angular/router";

describe("App", () => {
  let app: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideTaiga(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the app", () => {
    expect(app).toBeTruthy();
  });
});
