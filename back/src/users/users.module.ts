import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/_prisma-service/prisma.service';
import { PrismaServiceModule } from 'src/_prisma-service/prisma-service.module';
import { DatabaseConfig } from 'src/config/database.config';
import { ExternalService } from 'src/external/external.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [PrismaServiceModule, HttpModule],
  controllers: [UsersController],
  providers: [UsersService, PrismaService, DatabaseConfig, ExternalService],
  exports: [UsersService],
})
export class UsersModule {}
