import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: 'reactive',
        loadChildren: () => import('./reactive/reactive.routes').then((m) => m.reactiveRoutes)
    },
    {
        path: 'auth',
        loadChildren: () => import('./auth/pages/auth.routes') //alternativa con default en el route auth.routes
    },
    {
        path: 'country',
        loadChildren: () => import('./country/country.routes').then((m) => m.countryRoutes)
    },
    {
        path: '**',
        redirectTo: 'reactive'
    },


];
