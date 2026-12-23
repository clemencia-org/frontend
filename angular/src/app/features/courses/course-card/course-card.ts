import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Course {
  slug: string;
  from: string; // language the student already speaks
  flag: string; // file name in public/flags
  available: boolean;
}

@Component({
  selector: 'app-course-card',
  imports: [RouterLink],
  templateUrl: './course-card.html',
})
export class CourseCard {
  course = input.required<Course>(); // data received from the parent page
}