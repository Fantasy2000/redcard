
export interface Template {
  id: string;
  name: string;
  category: string;
  previewColor: string;
  icon: string;
}

export interface GeneratedContent {
  svgCode: string;
  title: string;
  content: string;
  tags: string[];
}

export interface Post {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  isVideo?: boolean;
  prompt?: string;
  publishDate: string;
  tag?: string;
}

export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  color: string;
}

export type Tab = 'home' | 'create' | 'me';

export interface User {
  name: string;
  id: string;
  avatar: string;
  bio: string;
}
