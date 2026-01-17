import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';
import { User } from '../users/user.model';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'secret123',
      passReqToCallback: true, // Important for accessing request
    });
  }

  async validate(request: any, payload: any) {
    console.log('JWT Validation started for payload:', payload);
    
    // Get token from request
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(request);
    
    if (!token) {
      throw new UnauthorizedException('No token provided');
    }
    
    // Check if token is blacklisted
    if (this.authService.isTokenRevoked(token)) {
      console.log('Token is blacklisted:', token.substring(0, 20) + '...');
      throw new UnauthorizedException('Token has been revoked');
    }
    
    // Check if user exists in database
    const user = await User.findOne({where:{id:payload.id},raw:true});
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }
}