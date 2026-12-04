import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('bookings')
  create(@Req() req: any, @Body() dto: CreateBookingDto) {
    const userId = req.user?.sub ?? req.user?.id;
    return this.bookingsService.create(userId, dto);
  }

  @Get('bookings')
  findMine(@Req() req: any) {
    const userId = req.user?.sub ?? req.user?.id;
    return this.bookingsService.findAllForUser(userId);
  }

  @Get('admin/bookings')
  @Roles('LIBRARIAN')
  findAllAdmin() {
    return this.bookingsService.findAllForAdmin();
  }
}