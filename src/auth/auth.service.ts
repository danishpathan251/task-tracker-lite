import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.model';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async register(data) {
    const hashed = await bcrypt.hash(data.password, 10);
    return User.create({ ...data, password: hashed });
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException();
    }

    return {
      token: this.jwt.sign({ id: user.id, role: user.role }),
    };
  }
}
