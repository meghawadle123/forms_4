import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'forms_4';

  @ViewChild('testForms')testForms!:NgForm
  genderArr=["Female","Male","Others"];

  selectedCourseArr=["java","javascript","angular","rxjs"];

  onFormAdd(){
    if(this.testForms.valid){
      console.log(this.testForms.status);
    }
  }
}
