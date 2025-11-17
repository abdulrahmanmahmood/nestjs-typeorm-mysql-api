import { Injectable } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentsRepsitory: Repository<Payment>,
  ) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const res = await this.paymentsRepsitory.save({
      amount: createPaymentDto.amount,
      currency: createPaymentDto.currency,
    });
    return res;
  }

  findAll(): Promise<Payment[]> {
    return this.paymentsRepsitory.find();
  }

  findOne(id: number): Promise<Payment | null> {
    return this.paymentsRepsitory.findOneBy({ id: id });
  }

  update(
    id: number,
    updatePaymentDto: UpdatePaymentDto,
  ): Promise<UpdateResult> {
    return this.paymentsRepsitory.update({ id: id }, updatePaymentDto);
  }

  async remove(id: number) {
    await this.paymentsRepsitory.delete({ id });
  }
}
