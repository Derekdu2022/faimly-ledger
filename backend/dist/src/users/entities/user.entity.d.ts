import { Role } from '../../common/enums';
export declare class User {
    id: number;
    username: string;
    passwordHash: string;
    role: Role;
    status: 'ACTIVE' | 'DISABLED';
    failedLoginAttempts: number;
    lockedUntil: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
