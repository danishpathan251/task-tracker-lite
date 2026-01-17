import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    // PassportModule MUST be configured properly
    PassportModule.register({ 
      defaultStrategy: 'jwt',
      session: false, // Add this if not using sessions
    }),
    
    // JWT Module configuration
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET || 'secret123',
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy, // This registers the strategy
  ],
  exports: [
    PassportModule, // Important for other modules
    JwtModule, // Important for other modules
    JwtStrategy, // Export it so it can be used elsewhere
    AuthService, // Optional: if needed elsewhere
  ],
})
export class AuthModule {}