import { Module } from '@nestjs/common';


import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    BooksModule,
    BorrowRequestsModule,
    BookingsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}