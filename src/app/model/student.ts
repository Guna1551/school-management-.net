export interface Student {
  id: number
  name: string
  class: string
  course_Id: number
  client_Id: number
  city: string
  mobile_No: number
  imagePath: string
}

export class StudentModel {

   id: number
  name: string
  class: string
  course_Id: number
  client_Id: number
  city: string
  mobile_No: number
  imagePath: string

    constructor(){
        this.id = 0;
        this.name = '';
        this.class = '';
        this.course_Id = 0;
        this.client_Id = 0;
        this.city = '';
        this.mobile_No = 0;
        this.imagePath = '';
    }

}