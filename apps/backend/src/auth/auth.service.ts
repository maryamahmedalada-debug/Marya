import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { identifier, password } = loginDto;
    const user = await this.usersRepository.findOne({
      where: [{ email: identifier }, { phone: identifier }],
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is inactive');
    }

    const payload = { sub: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    const { passwordHash, ...userWithoutPassword } = user;
    return { token, user: userWithoutPassword };
  }

  async register(registerDto: RegisterDto) {
    const { email, phone, password, firstName, lastName, role } = registerDto;

    if (email) {
      const existing = await this.usersRepository.findOne({ where: { email } });
      if (existing) throw new ConflictException('Email already registered');
    }

    if (phone) {
      const existing = await this.usersRepository.findOne({ where: { phone } });
      if (existing) throw new ConflictException('Phone already registered');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.usersRepository.create({
      email,
      phone,
      passwordHash,
      firstName,
      lastName,
      role,
    });

    await this.usersRepository.save(user);
    const { passwordHash: _, ...userWithoutPassword } = user;

    const payload = { sub: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    return { token, user: userWithoutPassword };
  }

  async getMe(userId: string) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new UnauthorizedException();
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
