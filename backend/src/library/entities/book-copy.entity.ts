import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Book } from './book.entity';
import { BookLoan } from './book-loan.entity';
import { BookStatus } from '../enums/book-status.enum';

@Entity('book_copies')
export class BookCopy extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare bookId: string;

  @Column({ unique: true })
  barcode: string;

  @Column({ nullable: true })
  callNumber: string;

  @Column({
    type: 'enum',
    enum: BookStatus,
    default: BookStatus.AVAILABLE,
  })
  status: BookStatus;

  @Column({ type: 'date', nullable: true })
  acquisitionDate: Date;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  cost: number;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  shelf: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ default: false })
  isReference: boolean;

  @Column({ type: 'json', nullable: true })
  condition: {
    physical: string;
    binding: string;
    pages: string;
    notes?: string;
  };

  @Column({ type: 'json', nullable: true })
  maintenanceHistory: {
    date: Date;
    type: string;
    description: string;
    performedBy: string;
  }[];

  @ManyToOne(() => Book, (book) => book.copies)
  @JoinColumn({ name: 'bookId' })
  book: Book;

  @OneToMany(() => BookLoan, (loan) => loan.bookCopy)
  loans: BookLoan[];
}
