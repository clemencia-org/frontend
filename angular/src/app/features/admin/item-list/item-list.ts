import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course } from '../../../shared/models/course.model';
import { CourseItem } from '../../../shared/models/course-item.model';
import { logApiError } from '../../../shared/error-codes';

@Component({
  imports: [RouterLink],
  selector: 'app-item-list',
  styleUrl: './item-list.css',
  templateUrl: './item-list.html',
})
export class ItemList implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  courseSlug = this.route.snapshot.paramMap.get('courseSlug');

  items = signal<CourseItem[]>([]);
  loading = signal(true);
  error = signal(false);

  ngOnInit() {
    this.http.get<Course>(`/api/courses/${this.courseSlug}`).subscribe({
      next: (course) => {
        this.items.set(course.items);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(true);
        this.loading.set(false);
        logApiError(err);
      },
    });
  }

  deleteItem(itemId: number) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    this.http.delete(`/api/course-items/${itemId}`).subscribe({
      next: () => {
        this.items.update(items => items.filter(item => item.id !== itemId));
      },
      error: () => {
        alert('Could not delete the item.');
      },
    });
  }
}