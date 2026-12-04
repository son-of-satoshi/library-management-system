import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBookingDto): Promise<{
        space: {
            name: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: Date;
        startTime: string;
        endTime: string;
    }>;
    findAllForUser(userId: number): Promise<({
        space: {
            name: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: Date;
        startTime: string;
        endTime: string;
    })[]>;
    findAllForAdmin(): Promise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        space: {
            name: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: Date;
        startTime: string;
        endTime: string;
    })[]>;
}
