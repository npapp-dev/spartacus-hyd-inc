import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay, withNoHttpTransferCache } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AppRoutingModule, BaseStorefrontModule, defaultCmsContentProviders, layoutConfigFactory, mediaConfig } from '@spartacus/storefront';
import { CartBaseRootModule } from '@spartacus/cart/base/root';
import { CartBaseModule } from '@spartacus/cart/base';
import { cartBaseTranslationChunksConfig, cartBaseTranslationsEn } from '@spartacus/cart/base/assets';
import { CART_BASE_FEATURE } from '@spartacus/cart/base/root';
import { AuthModule } from '@spartacus/core';
import { CmsConfig, I18nConfig, OccConfig, provideConfig, provideConfigFactory, SiteContextConfig } from '@spartacus/core';
import { AppComponent } from './app.component';
import { appRoutes } from './app.routes';
import { NxWelcomeComponent } from './nx-welcome.component';
import { SpartacusCartUtilsModule } from '@spartacus-hyd-inc/spartacus-cart-utils';
import { CartHydrationDemoComponent } from './cart-hydration-demo/cart-hydration-demo.component';

@NgModule({
  declarations: [AppComponent, NxWelcomeComponent, CartHydrationDemoComponent],
  imports: [
    BrowserModule,
    CommonModule,
    RouterModule.forRoot(appRoutes),
    StoreModule.forRoot({}),
    EffectsModule.forRoot([]),
    AppRoutingModule,
    BaseStorefrontModule,
    AuthModule.forRoot(),
    CartBaseRootModule,
    CartBaseModule,
    SpartacusCartUtilsModule,
  ],
  providers: [
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    provideClientHydration(withEventReplay(), withNoHttpTransferCache()),
    provideConfigFactory(layoutConfigFactory),
    provideConfig(mediaConfig),
    ...defaultCmsContentProviders,
    provideConfig(<OccConfig>{
      backend: {
        occ: {
          baseUrl: 'https://40.76.109.9:9002',
        },
      },
    }),
    provideConfig(<SiteContextConfig>{
      context: {},
    }),
    provideConfig(<CmsConfig>{
      featureModules: {
        [CART_BASE_FEATURE]: {
          module: () =>
            import('@spartacus/cart/base').then((m) => m.CartBaseModule),
        },
      },
    }),
    provideConfig(<I18nConfig>{
      i18n: {
        resources: { en: cartBaseTranslationsEn },
        chunks: cartBaseTranslationChunksConfig,
        fallbackLang: 'en',
      },
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
