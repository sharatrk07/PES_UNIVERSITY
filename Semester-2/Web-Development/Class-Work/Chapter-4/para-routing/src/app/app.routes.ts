// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ListingDetailsComponent } from './listing-details/listing-details.component';
import { ListingIndividualComponent } from './listing-individual/listing-individual.component';

export const routes: Routes = [
{ path: 'home', component: HomeComponent },
{
    path: 'listings',
    component: ListingDetailsComponent,
    children: 
    [{ path: ':id', component: ListingIndividualComponent }],
},


{path:'',redirectTo:'/home', pathMatch:'full' },
{ path: '**', component: PageNotFoundComponent },
];
