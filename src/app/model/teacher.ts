export interface Teacher {
  id: number;
  teacher_Name: string;
  school_Name: string;
  subject_Name: string;
}

export class TeacherModel {
    id: number;
    teacher_Name: string;
  school_Name: string;
  subject_Name: string;

  constructor(){
    this.id = 0;
    this.teacher_Name = '';
    this.school_Name = '';
    this.subject_Name = '';
  }
}