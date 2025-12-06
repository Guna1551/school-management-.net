import { Routes } from '@angular/router';
import { StudentForm } from './pages/student-form/student-form';
import { StudentTable } from './pages/student-table/student-table';
import { StudentUpdate } from './pages/student-update/student-update';
import { SchoolDashboard } from './pages/school-dashboard/school-dashboard';
import { AddStudent } from './pages/add-student/add-student';
import { Auth } from './pages/auth/auth';
import { AuthGuard } from './auth-guard';

export const routes: Routes = [

    { path: '', redirectTo: 'auth', pathMatch: 'full' },
    { path: 'auth', component: Auth },
    { path: 'school-dashboard', component: SchoolDashboard, canActivate: [AuthGuard] },
    { path: 'student-form', component: StudentForm },
    { path: 'student-table', component: StudentTable },
    { path: 'student-update', component: StudentUpdate },
    { path: 'add-student', component: AddStudent }

];
