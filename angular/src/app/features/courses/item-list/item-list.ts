import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesApi } from '../courses-api';
import { getDefaultErrorMessage, logApiError } from '../../../shared/error-codes';
import { CourseItem, CourseResponse } from '../../../shared/models/course-item.model';

@Component({
  imports: [RouterLink],
  selector: 'app-item-list',
  styleUrl: './item-list.css',
  templateUrl: './item-list.html',
})
export class ItemList implements OnInit {
  private route = inject(ActivatedRoute);
  private coursesApi = inject(CoursesApi);

  kind = this.route.snapshot.data['kind'];
  errorMessage = signal<string | null>(null);
  items = signal<CourseItem[]>([]);
  loading = signal<boolean>(true);
  filteredItems = computed(() => this.items().filter(item => item.kind.toLowerCase() === this.kind));

  ngOnInit() {
   this.getCourse(); 
  }

  private getCourse() {
    const slug = this.route.parent?.snapshot.paramMap.get('courseSlug');

    if(!slug) {
      this.loading.set(false);
      return;
    }

    this.coursesApi.getItems(slug).subscribe({
      next: (data: CourseResponse) => {
        this.items.set(data.items);
        this.loading.set(false);
      },
      error: (err) => {
        logApiError(err);
        this.errorMessage.set(getDefaultErrorMessage(err));
        this.loading.set(false);
      }
    });
  }
}
