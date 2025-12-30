import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
   UserForm! : FormGroup;

   ngOnInit(){
    this.UserForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.minLength(10)]),
      age: new FormControl('', [Validators.required, Validators.minLength(2)]),
      address: new FormControl('', [Validators.required]),
      country: new FormControl('',[ Validators.required, Validators.minLength(1)]),
      password: new FormControl('',[Validators.required, Validators.minLength(8)]),
      fathername: new FormControl('', Validators.required),
      mothername: new FormControl('', Validators.required)
    })
  }

  async onSubmit() {
    console.log("this.UserForm", this.UserForm.value)
  }
  
}
