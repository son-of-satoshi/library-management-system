import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
export declare class UpdateBorrowRequestStatusDto {
    status: BorrowStatus;
    dueDate?: string;
    returnDate?: string;
    ratePerDay?: number;
}
export declare class BorrowRequestsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBorrowRequestDto): Promise<{
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        bookId: number;
    }>;
    findAllForUser(userId: number): Promise<{
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        bookId: number;
    }[]>;
    findAllForAdmin(): Promise<({
        user: {
            id: number;
            name: string;
            email: string;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        bookId: number;
    })[]>;
    updateStatus(id: number, dto: UpdateBorrowRequestStatusDto): Promise<{
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        bookId: number;
    }>;
}
