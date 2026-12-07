import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [FormsModule, CommonModule], // Import FormsModule and CommonModule
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent {
  serviceRequest = {
    serviceType: '',
    description: ''
  };

  services = ['Web Development', 'App Development', 'SEO Optimization'];

  submitted = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Service Request Submitted', this.serviceRequest);
      this.submitted = true;
      form.reset(); // Reset form after submission
    }
  }
}
