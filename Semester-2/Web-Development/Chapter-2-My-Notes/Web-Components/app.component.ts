import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { GreetComponent } from './greet/greet.component';
//import { ButtonComponent } from './button/button.component';
//import { FancyButtonComponent } from './fancy-button/fancy-button.component';
import { CardComponent } from './card/card.component';
@Component({
  selector: 'app-root',
  standalone: true,
  //imports: [RouterOutlet, GreetComponent],
  //imports: [RouterOutlet, ButtonComponent, FancyButtonComponent],
  imports: [RouterOutlet, CardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'content-projection';
   
  
    buttonClicked($event:any) {
                      console.log($event)
                      alert('Fancy Button has been clicked')
            } 
  
}
