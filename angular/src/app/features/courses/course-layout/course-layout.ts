import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-course-layout',
  styleUrl: './course-layout.css',
  templateUrl: './course-layout.html',
})
export class CourseLayout {}
