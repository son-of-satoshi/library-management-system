import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    create(createBookDto: CreateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        title: string;
        author: string;
        isbn: string | null;
        copies: number;
        genreId: number | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(genreId?: string, search?: string, page?: string, limit?: string): Promise<{
        data: ({
            genre: {
                name: string;
                id: number;
                slug: string | null;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            title: string;
            author: string;
            isbn: string | null;
            copies: number;
            genreId: number | null;
        })[];
        meta: {
            total: number;
            page: number;
            lastPage: number;
        };
    }>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        genre: {
            name: string;
            id: number;
            slug: string | null;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        title: string;
        author: string;
        isbn: string | null;
        copies: number;
        genreId: number | null;
    }, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateBookDto: UpdateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        title: string;
        author: string;
        isbn: string | null;
        copies: number;
        genreId: number | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        title: string;
        author: string;
        isbn: string | null;
        copies: number;
        genreId: number | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
