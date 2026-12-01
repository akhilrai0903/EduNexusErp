import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryItem } from './inventory-item.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { TransactionType } from '../enums/transaction-type.enum';

@Entity('inventory_transactions')
export class InventoryTransaction extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare itemId: string;

  @Column({
    type: 'enum',
    enum: TransactionType,
  })
  type: TransactionType;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  totalValue: number;

  @Column({ type: 'int' })
  balanceAfter: number;

  @Column({ type: 'uuid', nullable: true })
  declare staffId: string;

  @Column({ nullable: true })
  reference: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ nullable: true })
  supplier: string;

  @Column({ nullable: true })
  recipient: string;

  @Column({ nullable: true })
  location: string;

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, any>;

  @ManyToOne(() => InventoryItem, (item) => item.transactions)
  @JoinColumn({ name: 'itemId' })
  item: InventoryItem;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
