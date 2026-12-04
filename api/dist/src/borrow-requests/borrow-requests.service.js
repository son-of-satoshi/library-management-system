"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = exports.UpdateBorrowRequestStatusDto = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const fine_calculator_1 = require("./fine-calculator");
class UpdateBorrowRequestStatusDto {
}
exports.UpdateBorrowRequestStatusDto = UpdateBorrowRequestStatusDto;
let BorrowRequestsService = class BorrowRequestsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const book = await this.prisma.book.findUnique({
            where: { id: dto.bookId },
        });
        if (!book) {
            throw new common_1.NotFoundException(`Book with id ${dto.bookId} not found`);
        }
        const defaultDueDate = dto.dueDate
            ? new Date(dto.dueDate)
            : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
        return this.prisma.borrowRequest.create({
            data: {
                userId,
                bookId: book.id,
                bookTitle: book.title,
                bookAuthor: book.author,
                status: client_1.BorrowStatus.REQUESTED,
                dueDate: defaultDueDate,
            },
        });
    }
    async findAllForUser(userId) {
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
    async updateStatus(id, dto) {
        const existing = await this.prisma.borrowRequest.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException(`BorrowRequest #${id} not found`);
        }
        const nextDueDate = dto.dueDate
            ? new Date(dto.dueDate)
            : existing.dueDate ?? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
        let returnDate = existing.returnDate;
        let fineAmount = existing.fineAmount;
        if (dto.status === client_1.BorrowStatus.RETURNED ||
            dto.status === client_1.BorrowStatus.OVERDUE) {
            returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
            fineAmount = (0, fine_calculator_1.calculateFine)(nextDueDate, returnDate, dto.ratePerDay ?? 10);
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
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map