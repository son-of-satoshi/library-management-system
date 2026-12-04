import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

export class UpdateBorrowRequestStatusDto {
  status!: BorrowStatus;
  dueDate?: string;
  returnDate?: string;
  ratePerDay?: number;
}

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException(`Book with id ${dto.bookId} not found`);
    }

    const defaultDueDate =
      dto.dueDate
        ? new Date(dto.dueDate)
        : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        status: BorrowStatus.REQUESTED,
        dueDate: defaultDueDate,
      },
    });
  }

  async findAllForUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllForAdmin() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
        book: {
          select: { id: true, title: true, author: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestStatusDto) {
    const existing = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`BorrowRequest #${id} not found`);
    }

    const nextDueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : existing.dueDate ?? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    let returnDate: Date | null = existing.returnDate;
    let fineAmount = existing.fineAmount;

    if (
      dto.status === BorrowStatus.RETURNED ||
      dto.status === BorrowStatus.OVERDUE
    ) {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
      fineAmount = calculateFine(
        nextDueDate,
        returnDate,
        dto.ratePerDay ?? 10,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        dueDate: nextDueDate,
        returnDate,
        fineAmount,
      },
    });
  }
}