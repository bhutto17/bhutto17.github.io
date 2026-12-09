// The Library page. The nav shows "Library" once this list has at least one book.
// cover: optional path to an image in public/covers/ (e.g. '/covers/storytelling.jpg').
// Without a cover, the book gets a typographic cover in its shelf color.

export type Book = {
  title: string;
  author: string;
  why: string;
  shelf?: 'ink' | 'clay' | 'moss' | 'navy' | 'plum';
  cover?: string;
};

export const books: Book[] = [];
