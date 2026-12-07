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
