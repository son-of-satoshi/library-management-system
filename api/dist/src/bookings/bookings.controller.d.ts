import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: any, dto: CreateBookingDto): Promise<{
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
    findMine(req: any): Promise<({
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
    findAllAdmin(): Promise<({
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
