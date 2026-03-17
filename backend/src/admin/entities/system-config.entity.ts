import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn,
} from 'typeorm';

@Entity('system_configs')
export class SystemConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: false })
  configKey: string;

  @Column({ type: 'varchar', length: 500, nullable: false })
  configValue: string;

  @UpdateDateColumn()
  updatedAt: Date;
}
