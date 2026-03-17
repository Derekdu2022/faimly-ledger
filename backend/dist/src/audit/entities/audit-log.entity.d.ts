import { User } from '../../users/entities/user.entity';
export declare class AuditLog {
    id: number;
    operatorId: number;
    operator: User;
    operatorName: string;
    action: string;
    entityType: string;
    entityId: number;
    details: Record<string, any> | null;
    createdAt: Date;
}
