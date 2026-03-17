import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  operatorId: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'operatorId' })
  operator: User;

  @Column({ type: 'varchar', length: 50, nullable: false })
  operatorName: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  action: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  entityType: string;

  @Column({ type: 'int', nullable: false })
  entityId: number;

  @Column({ type: 'json', nullable: true })
  details: Record<string, any> | null;

  @Index('idx_audit_time')
  @CreateDateColumn()
  createdAt: Date;
}
