import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideExternalRouter } from '@daffodil/external-router';
import { provideVercelImageLoader } from '@daffodil/core';
import { provideDaffInMemoryDriver } from '@daffodil/driver/in-memory';
import { provideDaffProductInMemoryDriver } from '@daffodil/product/driver/in-memory';
import { provideDaffNavigationInMemoryDriver } from '@daffodil/navigation/driver/in-memory';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withFetch()), 
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideHttpClient(),
    provideExternalRouter(),
    provideVercelImageLoader('https://assets.daff.io', { quality: 25, defaultWidth: 256 }),
    provideDaffInMemoryDriver({ apiBase: 'daff-in-memory-web-api', passThroughUnknownRequests: true }),
    provideDaffProductInMemoryDriver(),
    provideDaffNavigationInMemoryDriver()]
};
