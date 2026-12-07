import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomStyleDirective } from './custom-style.directive';
import { NgClass, NgStyle } from '@angular/common';
import { ChildComponent } from './child/child.component';
import { ProductComponent } from './product/product.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CustomStyleDirective, NgClass, NgStyle, ChildComponent, ProductComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'custom-directive';
  username= 'Sharat';
}
