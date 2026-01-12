import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ExternalService } from './external.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('external')
export class ExternalController {
  constructor(private readonly externalService: ExternalService) {}

  @Get('todo/:id')
  getTodo(@Param('id', ParseIntPipe) id: number) {
    return this.externalService.getTodo(id);
  }

}
