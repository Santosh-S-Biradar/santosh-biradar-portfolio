import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  formData = {
    from_name: '',
    from_email: '',
    message: ''
  };

  sending = false;
  successMessage = '';
  errorMessage = '';

  sendEmail() {
    this.sending = true;
    this.successMessage = '';
    this.errorMessage = '';

    emailjs.send(
      'service_2qpo82l',
      'template_f37wsgm',
      this.formData,
      'zH471XAkg9vsRVjWq' 
    ).then(() => {
      this.successMessage = 'Message sent successfully!';
      this.formData = { from_name: '', from_email: '', message: '' };
      this.sending = false;
    }).catch(() => {
      this.errorMessage = 'Failed to send message. Please try again.';
      this.sending = false;
    });
  }
}
