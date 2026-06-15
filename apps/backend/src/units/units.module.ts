import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitsService } from './units.service';
import { UnitsController } from './units.controller';
import { Unit } from '../entities/unit.entity';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Unit, User, Community])],
  providers: [UnitsService],
  controllers: [UnitsController],
  exports: [UnitsService],
})
export class UnitsModule {}
