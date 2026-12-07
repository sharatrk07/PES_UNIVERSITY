// CONTENT-PROJECTION

import { Component, Input } from '@angular/core';

@Component({
  selector: 'greet',
  template: `{{ message }}`,
  styleUrls: ['./greet.component.css']
})
export class GreetComponent {
  @Input() message: string = '';
  
  constructor() {}
}

//  LIFECYCLE HOOKS 


import { Component, OnInit, OnChanges, SimpleChanges, AfterViewInit, AfterContentInit, AfterViewChecked, AfterContentChecked, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Angular Lifecycle Hooks</h1>
    <p>Check the console for lifecycle hook messages.</p>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnChanges, AfterViewInit, AfterContentInit, AfterViewChecked, AfterContentChecked, OnDestroy {
  title = 'Lifecycle Hooks Example';

  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges called:', changes);
  }

  ngOnInit() {
    console.log('ngOnInit called');
  }

  ngAfterContentInit() {
    console.log('ngAfterContentInit called');
  }

  ngAfterContentChecked() {
    console.log('ngAfterContentChecked called');
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit called');
  }

  ngAfterViewChecked() {
    console.log('ngAfterViewChecked called');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy called');
  }
}



// ATTRIBUTE DIRECTIVES
// 1. NG class

import { Component } from '@angular/core';
import { Cars } from './cars';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  cars: Cars[] = [
    { name: 'MG Hector', color: 'blue' },
    { name: 'Ford', color: 'olive' },
    { name: 'Kia', color: 'orange' },
    { name: 'BMW', color: 'red' },
    { name: 'Jaguar', color: 'green' },
    { name: 'Suzuki', color: 'purple' },
  ];
}



// 2. NgStyle
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>NgStyle Example</h1>
    <div [ngStyle]="{'color': textColor, 'font-size': fontSize}">
      This text changes style based on the condition.
    </div>
    <button (click)="changeStyle()">Change Style</button>
  `,
})
export class AppComponent {
  textColor = 'blue';
  fontSize = '20px';

  changeStyle() {
    this.textColor = this.textColor === 'blue' ? 'green' : 'blue';
    this.fontSize = this.fontSize === '20px' ? '24px' : '20px';
  }
}


// 3. NgModel
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>NgModel Example</h1>
    <input [(ngModel)]="name" placeholder="Enter your name" />
    <p>Hello, {{ name }}!</p>
  `,
})
export class AppComponent {
  name = '';
}


// STRUCTURAL DIRECTIVES
// 1. *ngIf
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './ngif-example.component.html',
})
export class NgIfExampleComponent {
  isVisible = false;

  toggleMessage() {
    this.isVisible = !this.isVisible;
  }
}



// 2. *ngFor
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './ngfor-example.component.html',
})
export class NgForExampleComponent {
  items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
}



// 3. *ngSwitch

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './ngswitch-example.component.html',
})
export class NgSwitchExampleComponent {
  selectedColor = 'red';
}



// PIPES


import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  text: string = 'Hello Angular Pipes!';
  currentDate: Date = new Date();
  price: number = 1234.56;
  jsonObject: any = { name: 'John', age: 30, city: 'New York' };
  percentage: number = 0.8567;
  decimalValue: number = 123.456789;
  items: string[] = ['Apple', 'Banana', 'Cherry', 'Date', 'Fig', 'Grapes'];
}


// CUSTOM PIPES: titlecasepipe.ts

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titlecase'
})
export class TitleCasePipe implements PipeTransform {
  transform(value: string): string {
    return value.replace(/\b\w/g, char => char.toUpperCase());
  }
}

// custom pipes: app.component.ts

import { Component } from '@angular/core';
import { TitleCasePipe } from './titlecase.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  text: string = 'hello angular';
}


// ANGULAR FORMS



// BUILDING OUR LOGIN FORM

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule], // Import ReactiveFormsModule here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    }
  }
}




// MODEL DRIVEN FORM 

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    }
  }
}

