import { Component, inject } from '@angular/core';
import { Student, StudentModel } from '../../model/student';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {


  studentObj: StudentModel;
  http = inject(HttpClient);
  router = inject(Router);
  constructor(){
    this.studentObj = new StudentModel();
  }

  onSaveStudent() {
    debugger;
    this.http.post<Student>("https://schooldemo.runasp.net/api/Student",this.studentObj).subscribe((res:Student)=>{
      debugger;
      if(res.id != 0){
        alert("Student "+res.name+" saved successfully!!!");
        this.router.navigate(['/student-table']);
      }else{
        alert("Failed to save the student");
      }

    })

}
onDetails(){
  this.router.navigate(['/student-table']);
}
   

}
