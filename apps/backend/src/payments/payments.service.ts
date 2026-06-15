import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from '../entities/invoice.entity';
import { User } from '../entities/user.entity';
import { Unit } from '../entities/unit.entity';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { InvoiceStatus } from '../common/enums';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoicesRepository: Repository<Invoice>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
  ) {}

  async findAll(query: { residentId?: string; status?: InvoiceStatus }): Promise<Invoice[]> {
    const qb = this.invoicesRepository
      .createQueryBuilder('invoice')
      .leftJoinAndSelect('invoice.resident', 'resident')
      .leftJoinAndSelect('invoice.unit', 'unit')
      .orderBy('invoice.createdAt', 'DESC');

    if (query.residentId) {
      qb.andWhere('resident.id = :residentId', { residentId: query.residentId });
    }
    if (query.status) {
      qb.andWhere('invoice.status = :status', { status: query.status });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<Invoice> {
    const invoice = await this.invoicesRepository.findOne({
      where: { id },
      relations: ['resident', 'unit'],
    });
    if (!invoice) {
      throw new NotFoundException(`Invoice with id ${id} not found`);
    }
    return invoice;
  }

  async create(dto: CreateInvoiceDto): Promise<Invoice> {
    const { residentId, unitId, ...rest } = dto;
    const invoice = this.invoicesRepository.create(rest);
    invoice.resident = await this.usersRepository.findOne({ where: { id: residentId } });
    if (unitId) {
      invoice.unit = await this.unitsRepository.findOne({ where: { id: unitId } });
    }
    return this.invoicesRepository.save(invoice);
  }

  async markAsPaid(id: string): Promise<Invoice> {
    const invoice = await this.findOne(id);
    invoice.status = InvoiceStatus.PAID;
    invoice.paidAt = new Date();
    return this.invoicesRepository.save(invoice);
  }

  async getStats(): Promise<{
    totalCollected: number;
    pendingAmount: number;
    overdueAmount: number;
    invoiceCount: number;
  }> {
    const sumByStatus = async (status: InvoiceStatus): Promise<number> => {
      const result = await this.invoicesRepository
        .createQueryBuilder('invoice')
        .select('COALESCE(SUM(invoice.amount), 0)', 'sum')
        .where('invoice.status = :status', { status })
        .getRawOne();
      return parseFloat(result.sum);
    };

    const totalCollected = await sumByStatus(InvoiceStatus.PAID);
    const pendingAmount = await sumByStatus(InvoiceStatus.PENDING);
    const overdueAmount = await sumByStatus(InvoiceStatus.OVERDUE);
    const invoiceCount = await this.invoicesRepository.count();

    return { totalCollected, pendingAmount, overdueAmount, invoiceCount };
  }
}
