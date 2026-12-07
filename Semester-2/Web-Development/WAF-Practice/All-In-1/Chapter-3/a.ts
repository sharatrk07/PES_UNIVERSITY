// 2 WAY PROPERTY BINDING 

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  name: string = '';

  updateName(newName: string) {
    this.name = newName;
  }
}


// EVENT BINDING
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  message: string = 'Click the button to change this message!';

  updateMessage() {
    this.message = 'Button clicked! The message has been updated.';
  }
}


// ROUTE

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { UserComponent } from './user/user.component';
import { ServiceComponent } from './service/service.component';
import { ContactusComponent } from './contactus/contactus.component';

export const routes: Routes = [
  { 
    path: '', 
    title: 'App Home Page', 
    component: HomeComponent 
  },
  { 
    path: 'user', 
    title: 'App User Page', 
    component: UserComponent 
  },
  { 
    path: 'service', 
    title: 'App Service Page', 
    component: ServiceComponent 
  },
  { 
    path: 'contactus', 
    title: 'App Contact Us Page', 
    component: ContactusComponent 
  }
];


// PARAMETERIZED ROUTER

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Routes } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <h1>Users</h1>
    <a [routerLink]="['/user', 1]">User 1</a>
    <a [routerLink]="['/user', 2]">User 2</a>
    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}

@Component({
  selector: 'app-user',
  template: `<h2>User ID: {{ userId }}</h2>`,
})
export class UserComponent implements OnInit {
  userId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
    });
  }
}

const routes: Routes = [
  { path: 'user/:id', component: UserComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  declarations: [AppComponent, UserComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}

