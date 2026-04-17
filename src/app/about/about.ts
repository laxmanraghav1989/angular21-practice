import { Component, OnInit } from '@angular/core';
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormGroup, FormControl, Validators, FormBuilder } from "@angular/forms";

@Component({
  selector: 'app-about',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
userDetails: any
constructor( private fb: FormBuilder){}
// userDetails = new FormGroup({
//   name: new FormControl('', Validators.required),
//   password: new FormControl('', Validators.required)
// })

ngOnInit(): void {
  this.userDetails = this.fb.group({
    name: [''],
    password: ['']
  })
}
onSubmit(){
  if (this.userDetails.valid){
    console.log(this.userDetails.patchValue({
      name: 'Dhanjay',
      // password: 'fsdfdsffsd'
    }));
  }
  else {
    alert('invalid format')
  }
}

}
