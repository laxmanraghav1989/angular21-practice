import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  userForm: any
  constructor(private fb: FormBuilder){
  this.userForm = this.fb.group({
    name: ['', Validators.required],
    password: ['', Validators.required],
  })
  }
  // userForm = new FormGroup({
  //   name: new FormControl('', Validators.required),
  //   password: new FormControl('', Validators.required),
  // })
  @Input() user : string | undefined;
  @Output() eventMsg = new EventEmitter<string>;
  userAction(){
    this.eventMsg.emit("This is my Page");
  }

  onSubmit(){
    if (this.userForm.valid) (
      console.log(this.userForm.value)
    )
    else {
      console.log("invalid form")
    }
    
  }
}
