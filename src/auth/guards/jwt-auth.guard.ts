// JwtAuthGuard – apply with @UseGuards(JwtAuthGuard) to protect any route with a Bearer JWT.
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
