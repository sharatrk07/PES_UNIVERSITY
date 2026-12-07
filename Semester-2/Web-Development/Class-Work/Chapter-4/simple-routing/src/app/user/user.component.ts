import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule, CommonModule], // Import FormsModule and CommonModule
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  user = {
    username: '',
    email: '',
    password: ''
  };

  submitted = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('User Registered', this.user);
      this.submitted = true;
      form.reset(); // Reset form after submission
    }
  }
}
