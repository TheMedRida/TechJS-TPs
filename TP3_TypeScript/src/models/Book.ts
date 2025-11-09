export enum BookStatus {
    Read = "Read",
    Reread = "Re-read",
    DNF = "DNF",
    CurrentlyReading = "Currently reading",
    ReturnedUnread = "Returned Unread",
    WantToRead = "Want to read"
  }
  
  export enum BookFormat {
    Print = "Print",
    PDF = "PDF",
    Ebook = "Ebook",
    AudioBook = "AudioBook"
  }
  
  export interface IBook {
    title: string;
    author: string;
    pages: number;
    status: BookStatus;
    price: number;
    pagesRead: number;
    format: BookFormat;
    suggestedBy: string;
    finished: boolean;
  }
  
  export class Book {
    constructor(
      public title: string,
      public author: string,
      public pages: number,
      public status: BookStatus,
      public price: number,
      public pagesRead: number,
      public format: BookFormat,
      public suggestedBy: string,
      public finished: boolean = false
    ) {
      this.updateFinishedStatus();
    }
  
    // Calculate reading percentage
    currentlyAt(): number {
      return Math.round((this.pagesRead / this.pages) * 100);
    }
  
    // Update pages read and check if finished
    updatePagesRead(pages: number): void {
      this.pagesRead = Math.min(pages, this.pages);
      this.updateFinishedStatus();
    }
  
    // Delete book method (in a real app, this would interact with database)
    deleteBook(): void {
      console.log(`Book "${this.title}" has been deleted`);
    }
  
    // Check if book is finished
    private updateFinishedStatus(): void {
      this.finished = this.pagesRead >= this.pages;
      if (this.finished && this.status !== BookStatus.Read) {
        this.status = BookStatus.Read;
      }
    }
  
    // Get book info
    getBookInfo(): string {
      return `${this.title} by ${this.author} - ${this.currentlyAt()}% read`;
    }
  }
  
  export default Book;