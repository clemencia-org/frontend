import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { logApiError } from '../../../shared/error-codes';

interface Course {
  id: number;
  slug: string;
  fromLanguage: string;
  toLanguage: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  private http = inject(HttpClient);

  courses = signal<Course[]>([]);
  loading = signal(true);
  error = signal(false);

  ngOnInit() {
    this.http.get<Course[]>('/api/courses').subscribe({
      next: (courses) => {
        this.courses.set(courses);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(true);
        this.loading.set(false);
        logApiError(err);
      }
    });
  }
}