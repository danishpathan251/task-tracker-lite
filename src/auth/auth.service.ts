import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.model';
import { RegisterDto } from './register.dto';
import { LoginDto } from './login.dto';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  // Use Map to store token expiration time
  private tokenBlacklist = new Map<string, number>();

  // Add token to blacklist
  revokeToken(token: string) {
    try {
      // Decode token to get expiration time
      const decoded = this.jwt.decode(token) as any;
      if (decoded && decoded.exp) {
        const expirationTime = decoded.exp * 1000; // Convert to milliseconds
        this.tokenBlacklist.set(token, expirationTime);
        
        // Cleanup expired tokens periodically (optional)
        this.cleanupExpiredTokens();
      } else {
        // If no expiration, set a default (24 hours)
        const expirationTime = Date.now() + (24 * 60 * 60 * 1000);
        this.tokenBlacklist.set(token, expirationTime);
      }
      console.log(`Token revoked: ${token.substring(0, 20)}...`);
      return true;
    } catch (error) {
      console.error('Error revoking token:', error);
      return false;
    }
  }

  // Check if token is revoked
  isTokenRevoked(token: string): boolean {
    // Cleanup expired tokens first
    this.cleanupExpiredTokens();
    
    if (this.tokenBlacklist.has(token)) {
      console.log(`Token found in blacklist: ${token.substring(0, 20)}...`);
      return true;
    }
    return false;
  }

  // Cleanup expired tokens from blacklist
  private cleanupExpiredTokens() {
    const now = Date.now();
    for (const [token, expiration] of this.tokenBlacklist.entries()) {
      if (expiration < now) {
        this.tokenBlacklist.delete(token);
      }
    }
  }

  // Get blacklist status (for debugging)
  getBlacklistStatus() {
    return {
      count: this.tokenBlacklist.size,
      tokens: Array.from(this.tokenBlacklist.entries()).map(([token, exp]) => ({
        token: `${token.substring(0, 10)}...`,
        expiresAt: new Date(exp).toISOString(),
        isExpired: exp < Date.now(),
      })),
    };
  }

  async register(data: RegisterDto) {
    try {
      if (data.password !== data.confirmPassword) {
        throw new BadRequestException({
          success: false,
          message: 'Password and confirm password must match',
        });
      }

      // Check if user already exists
      const existingUser = await User.findOne({ where: { email: data.email } });
      if (existingUser) {
        throw new BadRequestException({
          success: false,
          message: 'User with this email already exists',
        });
      }

      const hashed = await bcrypt.hash(data.password, 10);
      const role = data.role ? data.role : 'USER';

      const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashed,
        role,
      });

      return {
        success: true,
        message: 'User registered successfully',
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        },
      };
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException({
        success: false,
        message: 'Registration failed',
        error: error.message,
      });
    }
  }

  async login(data: LoginDto) {
    try {
      const { email, password } = data;

      if (!email || !password) {
        throw new UnauthorizedException({
          success: false,
          message: 'Email and password are required',
        });
      }

      const user = await User.findOne({ where: { email }, raw: true });

      if (!user) {
        throw new UnauthorizedException({
          success: false,
          message: 'Invalid credentials',
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new UnauthorizedException({
          success: false,
          message: 'Invalid credentials',
        });
      }

      const token = this.jwt.sign({ 
        id: user.id, 
        role: user.role, 
        email: user.email 
      });

      return {
        success: true,
        message: 'Login successful',
        data: {
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException({
        success: false,
        message: 'Login failed',
        error: error.message,
      });
    }
  }

  // Validate token (for logout verification)
  async validateToken(token: string) {
    try {
      const decoded = this.jwt.verify(token);
      return {
        valid: true,
        decoded,
      };
    } catch (error) {
      return {
        valid: false,
        error: error.message,
      };
    }
  }
}