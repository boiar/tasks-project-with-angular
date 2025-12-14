import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {


  constructor(private formBuilder: FormBuilder) {}

  loginForm!:FormGroup;

  ngOnInit(): void {
    this.createForm();
  }
  createForm(){
    this.loginForm = this.formBuilder.group({
      email: [ '', [Validators.required, Validators.email] ],
      password: [ '', [Validators.required, Validators.minLength(3)] ],
    })

  }



}
