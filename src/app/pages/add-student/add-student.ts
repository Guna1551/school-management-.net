import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { StudentService } from './services/add-student-service';
import { Student } from './services/add-student-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-add-student',
  imports:[CommonModule, FormsModule],
  templateUrl: './add-student.html',
  styleUrls: ['./add-student.css'],
  animations: [ trigger('fadeList', [
      
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(6px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'none' }))
      ]),
      
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(6px)' }),
          stagger(50, animate('200ms ease-out', style({ opacity: 1, transform: 'none' })))
        ], { optional: true })
      ])
    ])
  ]
})
export class AddStudent {
  students: Student[] = [
    { id: 0, name: '', class: '', course_Id: 0, client_Id: 0, city: '', mobile_No: 0, imageFile: null, imagePreview: '' }
  ];

  constructor(private studentService: StudentService) {}

  addStudent() {
    this.students.push({
      id: 0,
      name: '',
      class: '',
      course_Id: 0,
      client_Id: 0,
      city: '',
      mobile_No: 0,
      imageFile: null,
      imagePreview: ''
    });
  }

  removeStudent(index: number) {
    if (this.students.length > 1) {
      this.students.splice(index, 1);
    }
  }

  onFileSelected(event: any, index: number) {
    const file = event.target.files[0];
    if (file) {
      this.students[index].imageFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.students[index].imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  saveBulk() {
    const formData = new FormData();

   
    const studentsData = this.students.map(s => ({
      id: s.id,
      name: s.name,
      class: s.class,
      course_Id: s.course_Id,
      client_Id: s.client_Id,
      city: s.city,
      mobile_No: s.mobile_No
    }));

    formData.append('studentsJson', JSON.stringify(studentsData));
    this.students.forEach((student) => {
      if (student.imageFile) {
        formData.append('files', student.imageFile);
      }
    });

    this.studentService.addBulkStudents(formData).subscribe({
      next: () => {
        Swal.fire({
          title: 'Success!',
          text: 'All students added successfully!',
          icon: 'success',
          confirmButtonColor: '#3085d6'
        });
        this.students = [
          { id: 0, name: '', class: '', course_Id: 0, client_Id: 0, city: '', mobile_No: 0, imageFile: null, imagePreview: '' }
        ];
      },
      error: (err) => {
        console.error('Error:', err);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to add students.',
          icon: 'error',
          confirmButtonColor: '#d33'
        });
      }
    });
  }
}
