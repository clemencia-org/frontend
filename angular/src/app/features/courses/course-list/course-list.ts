import { Component } from '@angular/core';
import { Course, CourseCard } from '../course-card/course-card';

@Component({
  imports: [CourseCard],
  selector: 'app-course-list',
  styleUrl: './course-list.css',
  templateUrl: './course-list.html',
})
export class CourseList {
  courses: Course[] = [
    { slug: 'spanish-english', from: 'English', flag: 'gb', available: true },
    { slug: 'spanish-arabic', from: 'Arabic', flag: 'sa', available: false },
    { slug: 'spanish-french', from: 'French', flag: 'fr', available: false },
    { slug: 'spanish-german', from: 'German', flag: 'de', available: false },
    { slug: 'spanish-italian', from: 'Italian', flag: 'it', available: false },
    { slug: 'spanish-portuguese', from: 'Portuguese', flag: 'br', available: false },
    { slug: 'spanish-chinese', from: 'Chinese', flag: 'cn', available: false },
    { slug: 'spanish-japanese', from: 'Japanese', flag: 'jp', available: false },
    { slug: 'spanish-spanish', from: 'Spanish (advanced)', flag: 'es', available: false },
  ];
}
