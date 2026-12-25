import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CourseResponse } from '../../shared/models/course-item.model';

@Injectable({
  providedIn: 'root',
})
export class CoursesApi {
    private http = inject(HttpClient);

    getItems(slug: string) {
        return this.http.get<CourseResponse>(`api/courses/${slug}`)
    }
}
