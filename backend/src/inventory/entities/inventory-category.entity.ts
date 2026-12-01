import { Entity, Column, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryItem } from './inventory-item.entity';

@Entity('inventory_categories')
export class InventoryCategory extends TenantBaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  code: string;

  @Column({ type: 'uuid', nullable: true })
  parentCategoryId: string;

  @Column({ type: 'int', default: 0 })
  level: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'json', nullable: true })
  attributes: {
    name: string;
    type: string;
    required: boolean;
    options?: string[];
  }[];

  @Column({ type: 'json', nullable: true })
  settings: {
    allowSubcategories?: boolean;
    requireSerialNumbers?: boolean;
    trackExpiry?: boolean;
    allowMaintenance?: boolean;
  };

  @OneToMany(() => InventoryItem, (item) => item.category)
  items: InventoryItem[];
}
