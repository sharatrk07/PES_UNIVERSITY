import { Routes } from '@angular/router';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { ServiceComponent } from './service/service.component';
import { UserComponent } from './user/user.component';

export const routes: Routes = [
    { 
        path: '',
        title: 'App Home Page',
        component: HomeComponent
    },
    {
        path: 'home',
        title: 'App Home Page',
        component: HomeComponent
    },
    {
        path: 'user',
        title: 'User Page',
        component: UserComponent
    },
    {
        path: 'contact',
        title: 'Contact Page',
        component: ContactComponent
    },
    {
        path: 'service',
        title: 'Service Page',
        component: ServiceComponent
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
