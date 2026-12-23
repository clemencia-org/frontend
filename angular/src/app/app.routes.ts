import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { CourseList } from './features/courses/course-list/course-list';
import { authGuard } from './features/auth/auth.guard';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'login', component: Login},
    {path: 'register', component: Register},
    {path: 'courses', component: CourseList, canActivate: [authGuard]},
    {path: '**', redirectTo: ''}
];
