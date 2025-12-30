import { Component, NgModule, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { formatCurrency, JsonPipe } from '@angular/common';
import { Formarray } from "./formarray/formarray";
import { Home } from "./home/home";
import { Password } from "./password/password";
import { Event } from "./event/event";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, FormsModule, Formarray, Password, Event],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');

message = ''
name = ''

showMessage() {
  this.message = "button was clicked" ;
}

updateName(event : any){
  this.name = event.target.value
}

 
}
