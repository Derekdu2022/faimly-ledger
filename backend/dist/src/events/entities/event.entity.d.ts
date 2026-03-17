export declare class Event {
    id: number;
    name: string;
    eventDate: string;
    location: string | null;
    remark: string | null;
    status: 'ACTIVE' | 'ARCHIVED';
    createdAt: Date;
    updatedAt: Date;
}
