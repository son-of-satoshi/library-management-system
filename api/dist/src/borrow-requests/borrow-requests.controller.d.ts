import { BorrowRequestsService, UpdateBorrowRequestStatusDto } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: any, dto: CreateBorrowRequestDto): Promise<{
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
    findMine(req: any): Promise<{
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
    findAllAdmin(): Promise<({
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
