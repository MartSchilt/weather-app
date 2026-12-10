import { ComponentFixture, TestBed } from "@angular/core/testing";
import { App } from "./app";
import { describe, beforeEach, it, expect } from "vitest";

describe("App", () => {
  let app: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the app", () => {
    expect(app).toBeTruthy();
  });
});
