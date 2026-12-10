import { provideTaiga } from "@taiga-ui/core";
import { provideHttpClient, withInterceptors, withXhr } from "@angular/common/http";
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from "@angular/core";
import { apiKeyInterceptor } from "./utils/apikey-interceptor";
import { mockDataInterceptor } from "./utils/mockdata-interceptor";
import { provideRouter } from "@angular/router";
import routeConfig from "./routes";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(withXhr(), withInterceptors([apiKeyInterceptor, mockDataInterceptor])),
    provideRouter(routeConfig),
    provideTaiga(),
  ],
};
