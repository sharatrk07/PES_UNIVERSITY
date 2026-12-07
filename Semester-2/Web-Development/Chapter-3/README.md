# ANGULAR APPLICATION - COMPONENTS, DATA BINDING, AND DIRECTIVES

This project demonstrates how to add components, use various data-binding techniques, and work with built-in Angular directives.

## ADDING A NEW COMPONENT

### STEP 1: Import the component in the app.routes.ts file and set the path and component within the routes array.

```typescript
import { RoomsComponent } from './rooms/rooms.component';

const routes: Routes = [
  { path: 'rooms', component: RoomsComponent },
];
STEP 2: Ensure that the RoomsComponent is imported in app.module.ts. If it's not imported automatically, manually import it and add it to the declarations array.

import { RoomsComponent } from './rooms/rooms.component';

@NgModule({
  declarations: [
    RoomsComponent,
    // other components
  ],
  imports: [
    // other modules
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
STEP 3: Add the following lines to the app.component.html page:

<a routerLink="/rooms">Rooms</a>
<app-rooms></app-rooms>
DATA BINDING IN ANGULAR
Data Binding in Angular is a mechanism for synchronizing data between the component (TypeScript) and the view (HTML). Angular supports multiple types of data binding:

1. INTERPOLATION
Definition: Interpolation is a one-way data-binding technique that binds a component's data to the view. It allows you to insert dynamic data (usually variables or expressions) directly into the HTML.

Syntax: {{ expression }}

Example:

<h1>{{ title }}</h1>
In this example, the value of the title property from the component is displayed in the <h1> element.

How it works: Angular evaluates the expression within the curly braces and replaces the content inside the braces with the result. It updates the view whenever the data in the component changes.

2. PROPERTY BINDING
Definition: Property binding is a one-way data-binding method that binds data from the component to an element's property or attribute. It is used to dynamically set properties of HTML elements, such as src, href, disabled, etc.

Syntax: [property]="expression"

Example:
<img [src]="imageUrl">
In this case, the imageUrl from the component is bound to the src attribute of the <img> tag.

How it works: The property inside the square brackets is bound to a field in the component, and when the component's property changes, the DOM element’s property or attribute is automatically updated.

3. EVENT BINDING
Definition: Event binding allows the view to respond to user interactions (like clicks, input changes, or other events) by binding an event from the DOM to a method in the component. It captures user events and triggers a corresponding method in the component.

Syntax: (event)="expression"

Example:

<button (click)="onButtonClick()">Click me</button>
Here, when the user clicks the button, the onButtonClick() method in the component is triggered.

How it works: Angular listens to the specified event (in this case, the click event) on the HTML element and then calls the bound method from the component. The data flow in this binding is from the view to the component.

TWO-WAY DATA BINDING (BONUS)
Definition: Two-way data binding combines both property binding and event binding, allowing for synchronization between the view and the component. Any changes made in the component are reflected in the view and vice versa.

Syntax: [(ngModel)]="property"

Example:

<input [(ngModel)]="name">
Here, the value of the name property in the component is displayed in the input field, and any change in the input field automatically updates the name property in the component.

How it works: When the user modifies the input, Angular updates the name property in the component, and if the property changes in the component, the change is reflected in the input field.

DIRECTIVES
Directives in Angular are instructions in the DOM (Document Object Model) that tell Angular how to modify or manipulate elements and their behavior. They are essentially markers on DOM elements that Angular compiles and processes to apply specific behaviors to those elements.

Angular recognizes three types of directives: Component Directives, Structural Directives, and Attribute Directives.

1. COMPONENT DIRECTIVES
Definition: Components in Angular are a special type of directive. A component directive includes a template (HTML view), and it controls a portion of the UI.

Example:

@Component({
  selector: 'app-my-component',
  templateUrl: './my-component.component.html'
})
export class MyComponent { }
A component directive is the most commonly used directive because every Angular application is built as a set of components.

2. STRUCTURAL DIRECTIVES
Definition: Structural directives are responsible for altering the structure of the DOM. They can add or remove elements from the DOM based on specific conditions.

Syntax: *directive

Example: *ngIf, *ngFor, *ngSwitch

How they work: Structural directives modify the layout by adding, removing, or manipulating the DOM elements.

*ngIf: Adds or removes an element based on a condition.

@if(rooms.availableRooms > 0){
    <h2>Available Rooms {{ rooms.availableRooms }}</h2>
}


*ngFor: Repeats an element for each item in an array.

@for $i from 1 through 5 {
  .item-#{$i} {
    width: #{$i * 20}px;
    height: #{$i * 20}px;


*ngSwitch: Displays elements based on matching expressions.

@switch $i {
      case 1:
        background-color: blue;
        break;
      case 2:
        background-color: green;
        break;
      case 3:
        background-color: yellow;
        break;
      case 4:
        background-color: orange;
        break;
      case 5:
        background-color: red;
        break;
      default:
        background-color: #ccc;
    }
    
3. ATTRIBUTE DIRECTIVES
Definition: Attribute directives modify the behavior or appearance of an existing DOM element or component. Unlike structural directives, they don’t change the layout of the DOM but can change the look or functionality of an element.

Example: ngClass, ngStyle, custom attribute directives.

ngClass: Dynamically adds or removes CSS classes.

<div [ngClass]="{'active': isActive}">Content</div>
ngStyle: Dynamically applies inline styles.

<div [ngStyle]="{'color': textColor}">Styled Text</div>

BUILT-IN DIRECTIVES

STRUCTURAL DIRECTIVES:
*ngIf: Displays or hides an element based on a condition.
*ngFor: Iterates over a list or array to generate a list of elements.
*ngSwitch: Switches between different elements based on a condition.

ATTRIBUTE DIRECTIVES:
ngClass: Adds or removes CSS classes dynamically based on conditions.

ex: [ngClass] = "e ? 'even' : 'odd'"

ngStyle: Adds or removes inline styles dynamically.

ngModel: Provides two-way data binding for form elements (used in forms).
These built-in directives simplify the process of dynamically altering the DOM and making applications more interactive and responsive.





PIPES IN ANGULAR JS
Pipes in AngularJS are a feature that transforms displayed data within templates. They format the data before displaying it to the user, such as converting a string to uppercase, formatting a date, or filtering an array.

The object keep as it is while storing
It changes while displaying it on the screen.

1. CurrencyPipe
The CurrencyPipe is used to format numbers as currency strings. It allows you to display a number as a currency value, customizing the currency code and display format (symbol or code).

Usage: {{ value | currency }}
Example: {{ 1234.56 | currency }} → $1,234.56

2. DatePipe
The DatePipe is used to format dates according to a specific format. It supports various predefined formats like full date, short date, and time, or you can specify your custom format.

Usage: {{ value | date }}
Example: {{ '2024-09-17' | date:'fullDate' }} → Tuesday, September 17, 2024

3. DecimalPipe
The DecimalPipe is used to transform a number into a decimal format, allowing you to specify the number of integer and fractional digits displayed.

Usage: {{ value | number }}
Example: {{ 1.2345 | number }} → 1.23
4. JsonPipe
The JsonPipe converts an object or array into a JSON-formatted string. It's useful for debugging or displaying object structures in the UI.

Usage: {{ value | json }}
Example: {{ { name: 'John', age: 30 } | json }} → {"name":"John","age":30}

5. LowerCasePipe
The LowerCasePipe is used to transform all characters in a string to lowercase.

Usage: {{ value | lowercase }}
Example: {{ 'HELLO WORLD' | lowercase }} → hello world

6. UpperCasePipe
The UpperCasePipe transforms all characters in a string to uppercase.

Usage: {{ value | uppercase }}
Example: {{ 'hello world' | uppercase }} → HELLO WORLD
7. PercentPipe
The PercentPipe is used to format a number as a percentage.

Usage: {{ value | percent }}
Example: {{ 0.25 | percent }} → 25%

8. SlicePipe
The SlicePipe returns a slice of an array or a substring. It’s useful for displaying a subset of data.

Usage: {{ value | slice }}
Example: {{ [1, 2, 3, 4, 5] | slice:1:3 }} → [2, 3]

9. AsyncPipe
The AsyncPipe automatically subscribes to an observable or promise and returns the latest value emitted. It unsubscribes when the component is destroyed.

Usage: {{ value | async }}
Example: {{ promise | async }}


NOTE:
  SLICING IN ANGULAR:

Slicing in Angular is done using the SlicePipe, which extracts a portion (slice) of an array or string. This pipe allows you to select elements starting from a specific index and optionally ending at another index. It returns a new array or substring without modifying the original data.

Example with Array:
  {{ [10, 20, 30, 40, 50] | slice:1:3 }}
  Output: [20, 30]

Example with String:

  {{ 'AngularSlicing' | slice:0:7 }}
  Output: "Angular"


