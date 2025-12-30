import { Component } from '@angular/core';
import { FormsModule,FormControl, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  onSubmit(form: any) {
    console.log(form.value);
    alert("Form submitted! Check console for output.");
  }

}
