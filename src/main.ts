import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

import { StoreModule } from '@ngrx/store';
import { cartReducer } from './app/store/cart.reducer';

bootstrapApplication(AppComponent, {
  providers: [


    provideRouter(routes),

    importProvidersFrom(
      HttpClientModule,


      TranslateModule.forRoot(),


      StoreModule.forRoot({
        cart: cartReducer
      })
    )
  ]
});
