import { CourseItem } from './course-item.model';

export interface Course {
  id: number;
  slug: string;
  fromLanguage: string;
  toLanguage: string;
  items: CourseItem[];
}