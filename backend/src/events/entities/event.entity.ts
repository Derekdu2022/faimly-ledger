import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;

  @Index('idx_event_date')
  @Column({ type: 'date', nullable: false })
  eventDate: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  location: string | null;

  @Column({ type: 'text', nullable: true })
  remark: string | null;

  @Column({
    type: 'enum',
    enum: ['ACTIVE', 'ARCHIVED'],
    default: 'ACTIVE',
  })
  status: 'ACTIVE' | 'ARCHIVED';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
