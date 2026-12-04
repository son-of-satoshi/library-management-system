import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import {
  BorrowRequestsService,
  UpdateBorrowRequestStatusDto,
} from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post('borrow-requests')
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    const userId = req.user?.sub ?? req.user?.id;
    return this.borrowRequestsService.create(userId, dto);
  }

  @Get('borrow-requests')
  findMine(@Req() req: any) {
    const userId = req.user?.sub ?? req.user?.id;
    return this.borrowRequestsService.findAllForUser(userId);
  }

  @Get('admin/borrow-requests')
  @Roles('LIBRARIAN')
  findAllAdmin() {
    return this.borrowRequestsService.findAllForAdmin();
  }

  @Patch('admin/borrow-requests/:id')
  @Roles('LIBRARIAN')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestStatusDto,
  ) {
    return this.borrowRequestsService.updateStatus(id, dto);
  }
}