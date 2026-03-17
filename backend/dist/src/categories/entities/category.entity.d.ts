export declare class Category {
    id: number;
    name: string;
    icon: string | null;
    status: 'ACTIVE' | 'INACTIVE';
    isDefault: boolean;
    sortOrder: number;
    createdAt: Date;
}
