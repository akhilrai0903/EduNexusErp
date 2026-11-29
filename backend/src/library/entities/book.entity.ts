import { Entity, Column, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { BookCopy } from './book-copy.entity';
import { BookCategory } from '../enums/book-category.enum';
import { BookStatus } from '../enums/book-status.enum';

@Entity('books')
export class Book extends TenantBaseEntity {
  @Column()
  title: string;

  @Column({ nullable: true })
  subtitle: string;

  @Column({ nullable: true })
  author: string;

  @Column({ nullable: true })
  isbn: string;

  @Column({ nullable: true })
  publisher: string;

  @Column({ type: 'date', nullable: true })
  publicationDate: Date;

  @Column({ type: 'int', default: 0 })
  edition: number;

  @Column({ nullable: true })
  language: string;

  @Column({
    type: 'enum',
    enum: BookCategory,
    default: BookCategory.GENERAL,
  })
  category: BookCategory;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  summary: string;

  @Column({ nullable: true })
  coverImage: string;

  @Column({ type: 'int', default: 0 })
  totalPages: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  price: number;

  @Column({
    type: 'enum',
    enum: BookStatus,
    default: BookStatus.AVAILABLE,
  })
  status: BookStatus;

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({ type: 'json', nullable: true })
  subjects: string[];

  @Column({ type: 'int', default: 0 })
  totalCopies: number;

  @Column({ type: 'int', default: 0 })
  availableCopies: number;

  @Column({ type: 'int', default: 0 })
  borrowedCopies: number;

  @Column({ type: 'int', default: 0 })
  reservedCopies: number;

  @Column({ type: 'int', default: 14 })
  loanPeriod: number; // days

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  finePerDay: number;

  @Column({ type: 'json', nullable: true })
  additionalInfo: Record<string, any>;

  @OneToMany(() => BookCopy, (copy) => copy.book)
  copies: BookCopy[];
}
