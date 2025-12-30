import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterLink, RouterModule } from "@angular/router";


@Component({  
  selector: 'app-signup',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, RouterLink, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  SignUp! : FormGroup;

  ngOnInit() {
    this.SignUp = new FormGroup ({
       name:  new FormControl('', [Validators.required]),
       email: new FormControl('', [Validators.required]),
       age: new FormControl ('', [Validators.required]),
       city: new FormControl('', [Validators.required]),
       Country: new FormControl('', [Validators.required]),
       password: new FormControl('', [Validators.required])

       
    })
  }

  async onSubmit() {
    if(this.SignUp.valid) {
      console.log("FORM IS VALID");
      console.log("FORM_VALUES", this.SignUp.value)
    } else {
      console.log("FORM IS NOT VALID")
    }
  }
}
