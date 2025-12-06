import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { StudentService } from '../student-service/student';
import { Student, StudentModel } from '../../model/student';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-student-table',
  imports: [CommonModule],
  templateUrl: './student-table.html',
  styleUrl: './student-table.css'
})
export class StudentTable implements OnInit{
students: Student[] = [];
  studentObj: StudentModel;

  pageSize = 10;
  currentPage = 1;

  router = inject(Router);
  http = inject(HttpClient);

  constructor(private studentService: StudentService) {
    this.studentObj = new StudentModel();
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data: Student[]) => {
        this.students = data || [];
        if (this.currentPage > this.totalPages) {
          this.currentPage = this.totalPages || 1;
        }
      },
      error: (err) => {
        console.error('Failed to load students', err);
      }
    });
  }

  get totalPages(): number {
    return Math.ceil((this.students?.length || 0) / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedStudents(): Student[] {
    if (!this.students || this.students.length === 0) return [];
    const start = (this.currentPage - 1) * this.pageSize;
    return this.students.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  prevPage(): void {
    if (this.currentPage > 1) this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.goToPage(this.currentPage + 1);
  }

  onEdit(student?: Student): void {
    if (student && student.id != null) {
      this.router.navigate(['/student-update'], { queryParams: { id: student.id } });
    } else {
      this.router.navigate(['/student-update']);
    }
  }

  onAddStudent(): void {
    this.router.navigate(['/add-student']);
  }

  onDeleteStudent(data: StudentModel): void {
    this.studentObj = data;

    Swal.fire({
      title: `Delete ${this.studentObj.name}?`,
      text: "This action cannot be undone.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.http.delete<Student>(`https://schooldemo.runasp.net/api/Student/${this.studentObj.id}`).subscribe({
          next: () => {
            this.students = this.students.filter(s => s.id !== this.studentObj.id);
            
            if (this.currentPage > this.totalPages) {
              this.currentPage = this.totalPages || 1;
            }

            Swal.fire({
              title: 'Deleted!',
              text: `${this.studentObj.name} has been successfully deleted.`,
              icon: 'success',
              confirmButtonColor: '#0d6efd',
              timer: 900,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error(err);
            Swal.fire({
              title: 'Error!',
              text: 'Failed to delete the student. Please try again.',
              icon: 'error',
              confirmButtonColor: '#dc3545'
            });
          }
        });
      }
    });
  }
}


  // onDeleteStudent(data: StudentModel){
  //   this.studentObj = data
  //   debugger;
  //   this.http.delete<Student>(`https://localhost:7200/api/Student/${this.studentObj.id}`).subscribe((res: Student) =>{
  //     debugger;
  //     if(res.id == this.studentObj.id){
  //       this.loadStudents();
  //     }else{
  //       alert("Error in Deleting Student");
  //     }
  //   })
  // }

