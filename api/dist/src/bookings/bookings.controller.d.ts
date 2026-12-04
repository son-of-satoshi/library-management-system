import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: any, dto: CreateBookingDto): Promise<{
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
    findMine(req: any): Promise<({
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
    findAllAdmin(): Promise<({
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
