import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './register.dto';
import { LoginDto } from './login.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

 @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.service.register(dto);
  }

 @Post('login')
login(@Body() dto: LoginDto) {
  return this.service.login(dto);
}

 @Post('logout')
@UseGuards(AuthGuard('jwt'))
logout(@Req() req) {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    this.service.revokeToken(token);
  }
  return { message: 'Logged out successfully' };
}

}
