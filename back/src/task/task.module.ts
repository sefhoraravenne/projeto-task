import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { PrismaService } from 'src/_prisma-service/prisma.service';
import { ConfigModule } from 'src/config/config.module';

@Module({
  controllers: [TaskController],
  providers: [TaskService, PrismaService],
  imports: [ConfigModule],
})
export class TaskModule {}
