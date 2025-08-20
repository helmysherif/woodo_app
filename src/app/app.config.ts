import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
// import Aura from '@primeng/themes/aura';
import Lara from '@primeng/themes/lara';
import { routes } from './app.routes';
import { NgwWowService } from 'ngx-wow';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { translateModule } from './translate.config';

export const appConfig: ApplicationConfig = {
  providers: [
    NgwWowService,
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          prefix: 'p',
          darkModeSelector: '',
          cssLayer: false,
        },
      },
    }),
    importProvidersFrom(translateModule),
    provideHttpClient(withFetch()),
  ],
};
