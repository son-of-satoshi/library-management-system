import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBookingDto): Promise<{
        space: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            name: string;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: number;
    }>;
    findAllForUser(userId: number): Promise<({
        space: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            name: string;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: number;
    })[]>;
    findAllForAdmin(): Promise<({
        user: {
            id: number;
            name: string;
            email: string;
        };
        space: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            name: string;
            capacity: number;
            location: string | null;
            isAvailable: boolean;
        };
    } & {
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        date: Date;
        startTime: string;
        endTime: string;
        spaceId: number;
    })[]>;
}
