import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-course-editor',
  styleUrl: './course-editor.css',
  templateUrl: './course-editor.html',
})
export class CourseEditor {
  private route = inject(ActivatedRoute);

  courseSlug = this.route.snapshot.paramMap.get('courseSlug');
}
