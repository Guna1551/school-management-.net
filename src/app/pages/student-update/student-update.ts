import { Component, inject, OnInit } from '@angular/core';
import { Student, StudentModel } from '../../model/student';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { StudentService } from '../student-service/student';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-student-update',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-update.html',
  styleUrl: './student-update.css'
})
export class StudentUpdate implements OnInit {

  studentObj: StudentModel;
  students: Student[] = [];
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  http = inject(HttpClient);
  router = inject(Router);

  constructor(private studentService: StudentService) {
    this.studentObj = new StudentModel();
  }

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
    });
  }

  onEdit(data: StudentModel) {
    this.studentObj = { ...data };
    this.previewUrl = this.studentObj.imagePath
      ? `https://schooldemo.runasp.net/api/${this.studentObj.imagePath}`
      : null;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onUpdateStudent() {
    const formData = new FormData();
    formData.append('Id', this.studentObj.id.toString());
    formData.append('Name', this.studentObj.name);
    formData.append('Class', this.studentObj.class);
    formData.append('Client_Id', this.studentObj.client_Id.toString());
    formData.append('Course_Id', this.studentObj.course_Id.toString());
    formData.append('City', this.studentObj.city);
    formData.append('Mobile_No', this.studentObj.mobile_No.toString());

    if (this.selectedFile) {
      formData.append('ImageFile', this.selectedFile, this.selectedFile.name);
    }

    this.http.put(`https://schooldemo.runasp.net/api/Student/${this.studentObj.id}`, formData)
      .subscribe({
        next: () => {
          Swal.fire({
            title: 'Student Updated!',
            text: `Student "${this.studentObj.name}" has been updated successfully.`,
            icon: 'success',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
          }).then(() => {
            this.router.navigate(['/student-table']);
          });
        },
        error: (err) => {
          console.error("Update failed:", err);
          Swal.fire({
            title: 'Update Failed',
            text: 'Something went wrong while updating the student.',
            icon: 'error',
            confirmButtonColor: '#d33',
            confirmButtonText: 'Try Again'
          });
        }
      });
  }
}