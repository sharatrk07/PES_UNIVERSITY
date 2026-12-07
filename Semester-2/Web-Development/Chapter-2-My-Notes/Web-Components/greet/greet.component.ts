import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-greet',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './greet.component.html',
  styleUrl: './greet.component.css'
})
export class GreetComponent {
 constructor() { this.message= '';}
  @Input() message: string;   

}
