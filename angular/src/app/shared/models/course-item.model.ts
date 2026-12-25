export type ItemKind = 'Lesson' | 'Story' | 'Exercise';

export interface Block {
  id?: number;
  title: string | null;
  body: string | null;
  image: string | null;
  audio: string | null;
  answer: string | null;
}

export interface CourseItem {
  id: number;
  kind: ItemKind;
  course_id?: number;
  blocks: Block[];
}