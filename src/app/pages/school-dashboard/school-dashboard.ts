import { CommonModule } from '@angular/common';
import { Component, HostBinding, inject, OnInit } from '@angular/core';
import { Student, StudentModel } from '../../model/student';
import { HttpClient } from '@angular/common/http';
import { StudentService } from '../student-service/student';
import { Teacher, TeacherModel } from '../../model/teacher';
import { TeacherService } from '../services/teacher-service';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-school-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-dashboard.html',
  styleUrls: ['./school-dashboard.css'],
  animations: [
  trigger('fadeIn', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(8px)' }),
      animate('220ms ease-out', style({ opacity: 1, transform: 'none' }))
    ])
  ]),
  trigger('fadeStagger', [
    transition(':enter', [
      query(':enter', [ style({ opacity: 0, transform: 'translateY(8px)' }) ], { optional: true }),
      query(':enter', [ stagger(60, animate('220ms ease-out', style({ opacity: 1, transform: 'none' })) ) ], { optional: true })
    ])
  ]),
  trigger('fadeRows', [
    transition(':enter', [
      query('tr', [
        style({ opacity: 0, transform: 'translateY(6px)' }),
        stagger(40, animate('180ms ease-out', style({ opacity: 1, transform: 'none' })))
      ], { optional: true })
    ])
  ])
]
})
export class SchoolDashboard implements OnInit  {

   @HostBinding('@fadeIn') animateRoot = true;

   isCollapsed: boolean = false; 

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
[x: string]: any;

  students: Student[] = [];
  studentObj: StudentModel;
  teachers: Teacher[] = [];
  teacherObj: TeacherModel;
  http = inject(HttpClient);
  teacherService = inject(TeacherService);

  constructor(private studentService: StudentService) {
    this.studentObj = new StudentModel;
    this.teacherObj = new TeacherModel;
  }

  ngOnInit(): void {
      this.loadStudents();
      this.loadTeachers();
  }

  loadStudents(){
    this.studentService.getStudents().subscribe(data => {
        this.students = data;
      });
  }

  loadTeachers(){
    this.teacherService.getRecentTeachaers().subscribe(data => {
      this.teachers = data;
    });
  }

   clients = [
    { School_Name: 'Client A' },
    { School_Name: 'Client B' }
  ];

  statCards = [
    { title: 'Students', value: 350, icon: 'fas fa-user-graduate', bg: 'bg-primary' },
    { title: 'Teachers', value: 45, icon: 'fas fa-chalkboard-teacher', bg: 'bg-success' },
    { title: 'Courses', value: 20, icon: 'fas fa-book', bg: 'bg-warning' },
    { title: 'Clients', value: 8, icon: 'fas fa-school', bg: 'bg-danger' }
  ];
}
