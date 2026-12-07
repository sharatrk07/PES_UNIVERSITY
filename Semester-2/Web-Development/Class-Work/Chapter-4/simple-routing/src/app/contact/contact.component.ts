import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common'; // Import CommonModule

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule], // Import FormsModule and CommonModule
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  submitted = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted', this.contact);
      this.submitted = true;
      form.reset(); // Reset form after submission
    }
  }
}
