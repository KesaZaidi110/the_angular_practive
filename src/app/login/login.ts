import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  LoginPage! : FormGroup; 

  ngOnInit(){
    this.LoginPage = new FormGroup ({
      name : new FormControl('' , [Validators.required]),
      email: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    })
  }
  async onSubmit() {
    console.log(this.LoginPage, this.LoginPage.value)

    alert('your form is submitted')
  }

}
