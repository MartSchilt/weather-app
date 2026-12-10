import * as apiKey from "./apikey.js";

export const environment = {
  production: false,
  useMockData: true,
  useMockError: false,
  apiUrl: "https://api.tomorrow.io/v4/",
  apiKey: () => apiKey.value,
};
