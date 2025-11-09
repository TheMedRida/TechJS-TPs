import mongoose, { Schema, Document } from 'mongoose';

export interface IBookDocument extends Document {
  title: string;
  author: string;
  pages: number;
  status: string;
  price: number;
  pagesRead: number;
  format: string;
  suggestedBy: string;
  finished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema: Schema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  pages: { type: Number, required: true, min: 1 },
  status: { 
    type: String, 
    required: true,
    enum: ['Read', 'Re-read', 'DNF', 'Currently reading', 'Returned Unread', 'Want to read']
  },
  price: { type: Number, required: true, min: 0 },
  pagesRead: { type: Number, required: true, min: 0 },
  format: { 
    type: String, 
    required: true,
    enum: ['Print', 'PDF', 'Ebook', 'AudioBook']
  },
  suggestedBy: { type: String, default: '' },
  finished: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Update finished status before saving
BookSchema.pre('save', function(this: IBookDocument, next) {
  this.finished = this.pagesRead >= this.pages;
  if (this.finished && this.status !== 'Read') {
    this.status = 'Read';
  }
  next();
});

export default mongoose.model<IBookDocument>('Book', BookSchema);