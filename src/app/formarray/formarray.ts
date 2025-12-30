import { Component } from '@angular/core';
import { ReactiveFormsModule, FormArray, FormControl, FormGroup, ɵInternalFormsSharedModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-formarray',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formarray.html',
  styleUrl: './formarray.css',
})
export class Formarray {
         
  myForms = new FormGroup ({
names : new FormArray ([
   new FormControl('')
])
 
  });

  get names(){
    return this.myForms.get('names') as FormArray
  }

  addName(){
    this.names.push(new FormControl(''));
  }
}
