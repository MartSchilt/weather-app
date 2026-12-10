import { Routes } from "@angular/router";

const routeConfig: Routes = [
  {
    path: "",
    loadComponent: () => import("./pages/home/home").then((m) => m.Home),
    title: "Weather",
  },
  {
    path: "map",
    loadComponent: () => import("./pages/map/map").then((m) => m.Map),
    title: "Weather map",
  },
  { path: "**", redirectTo: "home" }, // Wildcard - always last
];

export default routeConfig;
