import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Teacher } from '../../model/teacher';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private apiurl = 'https://schooldemo.runasp.net/api/RecentTeacher';

  constructor(private http: HttpClient) {}

  getRecentTeachaers(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(this.apiurl);
  }
  
}
