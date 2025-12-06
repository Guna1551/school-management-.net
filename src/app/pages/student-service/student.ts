import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../../model/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiurl = 'https://schooldemo.runasp.net/api/Student';
  
  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiurl);
  }
  
}
