import { User } from '../../users/entities/user.entity';
export declare class RefreshToken {
    id: number;
    userId: number;
    user: User;
    token: string;
    expiresAt: Date;
    revoked: boolean;
    createdAt: Date;
}
