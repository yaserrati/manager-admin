import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  formConfig: any = {
    name: 'loginForm',
    enctype: 'text/plain',
  };

  //My fields
  fields: any[] = [{
    type: 'input',
    label: 'Email address',
    inputType: 'email',
    name: 'email',
    value: 'agazinakou@gmail.com',
    col: 12,
    validations: [{
      name: 'required',
      validator: Validators.required,
      message: 'Email is required'
    }]
  },{
    type: 'input',
    label: 'Password',
    inputType: 'password',
    name: 'password',
    value: 'valar_dohaeris',
    col: 12,
    validations: [{
      name: 'required',
      validator: Validators.required,
      message: 'Password is required'
    }]
  },  {
    type: 'button',
    color: 'primary',
    label: 'login',
    col: 12
  }];

  constructor(private formBuilder: FormBuilder,
    private router: Router) { }

  ngOnInit() {
  }

  callBack(formData: any){
    this.auth(formData);
  }

  private auth(formData: any){
    console.log(formData);
  }

  redirect(){
    this.router.navigateByUrl('admin/dashboard', {
      state: {reload: true}
  });
 }
}
