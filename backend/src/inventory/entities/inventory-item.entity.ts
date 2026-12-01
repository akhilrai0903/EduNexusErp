import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryCategory } from './inventory-category.entity';
import { InventoryTransaction } from './inventory-transaction.entity';
import { ItemStatus } from '../enums/item-status.enum';

@Entity('inventory_items')
export class InventoryItem extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare categoryId: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  sku: string;

  @Column({ nullable: true })
  barcode: string;

  @Column({ nullable: true })
  brand: string;

  @Column({ nullable: true })
  model: string;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ type: 'int', default: 0 })
  minimumStock: number;

  @Column({ type: 'int', default: 0 })
  maximumStock: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  totalValue: number;

  @Column({
    type: 'enum',
    enum: ItemStatus,
    default: ItemStatus.ACTIVE,
  })
  status: ItemStatus;

  @Column({ nullable: true })
  unit: string;

  @Column({ nullable: true })
  supplier: string;

  @Column({ type: 'date', nullable: true })
  purchaseDate: Date;

  @Column({ type: 'date', nullable: true })
  expiryDate: Date;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  storageLocation: string;

  @Column({ type: 'json', nullable: true })
  specifications: Record<string, any>;

  @Column({ type: 'json', nullable: true })
  images: string[];

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({ type: 'json', nullable: true })
  maintenanceSchedule: {
    type: string;
    frequency: string;
    lastMaintenance?: Date;
    nextMaintenance?: Date;
  }[];

  @Column({ default: false })
  isConsumable: boolean;

  @Column({ default: false })
  isTrackable: boolean;

  @Column({ type: 'json', nullable: true })
  warranty: {
    period: number;
    startDate: Date;
    endDate?: Date;
    terms: string;
  };

  @ManyToOne(() => InventoryCategory, (category) => category.items)
  @JoinColumn({ name: 'categoryId' })
  category: InventoryCategory;

  @OneToMany(() => InventoryTransaction, (transaction) => transaction.item)
  transactions: InventoryTransaction[];
}
