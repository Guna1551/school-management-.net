import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private baseUrl = 'https://schooldemo.runasp.net/api/School';

  constructor(private http: HttpClient) {}

  addBulkStudents(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/bulk`, formData);
  }
}


export interface Student {
  id: number;
  name: string;
  class: string;
  course_Id?: number;
  client_Id: number;
  city: string;
  mobile_No?: number;
  imageFile?: File | null;
  imagePreview?: string;
}
