import { BorrowRequestsService, UpdateBorrowRequestStatusDto } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: any, dto: CreateBorrowRequestDto): Promise<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
        bookId: number;
    }>;
    findMine(req: any): Promise<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
        bookId: number;
    }[]>;
    findAllAdmin(): Promise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
        bookId: number;
    })[]>;
    updateStatus(id: number, dto: UpdateBorrowRequestStatusDto): Promise<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
        userId: number;
        bookId: number;
    }>;
}
