import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { InvoiceStatus } from '../common/enums';

@ApiTags('Payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('payments/stats')
  @ApiOperation({ summary: 'Get payment statistics' })
  getStats() {
    return this.paymentsService.getStats();
  }

  @Get('invoices')
  @ApiOperation({ summary: 'List invoices with optional filters' })
  @ApiQuery({ name: 'residentId', required: false })
  @ApiQuery({ name: 'status', enum: InvoiceStatus, required: false })
  findAll(
    @Query('residentId') residentId?: string,
    @Query('status') status?: InvoiceStatus,
  ) {
    return this.paymentsService.findAll({ residentId, status });
  }

  @Post('invoices')
  @ApiOperation({ summary: 'Create an invoice' })
  create(@Body() dto: CreateInvoiceDto) {
    return this.paymentsService.create(dto);
  }

  @Get('invoices/:id')
  @ApiOperation({ summary: 'Get an invoice by id' })
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }

  @Post('invoices/:id/pay')
  @ApiOperation({ summary: 'Mark an invoice as paid' })
  pay(@Param('id') id: string) {
    return this.paymentsService.markAsPaid(id);
  }
}
