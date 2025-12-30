import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, Validators } from "@angular/forms";
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-event',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class Event {
 
  Loginpages! : FormGroup;

  ngOnInit () {

    this.Loginpages = new FormGroup ({
      name : new FormControl('', [Validators.required])
    })
  }

  async onSubmit() {
    console.log(this.Loginpages, this.Loginpages.value)
  }

}
