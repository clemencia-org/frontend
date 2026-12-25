import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { CourseList } from './features/courses/course-list/course-list';
import { authGuard } from './features/auth/auth.guard';
import { CourseLayout } from './features/courses/course-layout/course-layout';
import { ItemList } from './features/courses/item-list/item-list';
import { Reader } from './features/courses/reader/reader';
import { Exercise } from './features/courses/exercise/exercise';
import { MainLayout } from './layouts/main-layout/main-layout';
import { adminGuard } from './features/admin/admin.guard';

export const routes: Routes = [
    {path: '', component: Home},

    {
        path: '',
        component: MainLayout,
        children: [
            { path: 'login', component: Login },
            { path: 'register', component: Register },
            { path: 'courses', component: CourseList, canActivate: [authGuard] },
        ],
    },

    {
        path: 'courses/:courseSlug',
        component: CourseLayout,
        canActivate: [authGuard],
        children: [
            { path: '', pathMatch: 'full', redirectTo: 'lessons' },

            { path: 'lessons', component: ItemList, data: { kind: 'lesson' } },
            { path: 'lessons/:itemId', component: Reader },

            { path: 'stories', component: ItemList, data: { kind: 'story' } },
            { path: 'stories/:itemId', component: Reader },

            { path: 'exercises', component: ItemList, data: { kind: 'exercise' } },
            { path: 'exercises/:itemId', component: Exercise },
        ]
    },

    {
        path: 'admin',
        canActivate: [adminGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'courses/:courseSlug',
                loadComponent: () => import('./features/admin/course-editor/course-editor').then(m => m.CourseEditor)
            },
            {
                path: 'courses/:courseSlug/items',
                loadComponent: () => import('./features/admin/item-list/item-list').then(m => m.ItemList),
            },
            {
                path: 'courses/:courseSlug/items/new',
                loadComponent: () => import('./features/admin/item-editor/item-editor').then(m => m.ItemEditor),
            },
            {
                path: 'courses/:courseSlug/:itemType/new',
                loadComponent: () => import('./features/admin/item-editor/item-editor').then(m => m.ItemEditor)
            }
        ]
    },
    
    {path: '**', redirectTo: ''}
];
