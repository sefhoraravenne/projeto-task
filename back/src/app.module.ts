import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { UploadController } from './upload/upload.controller';
import { UploadModule } from './upload/upload.module';
import { PrismaServiceModule } from './_prisma-service/prisma-service.module';
import { ExternalModule } from './external/external.module';

@Module({
  imports: [
    PrismaServiceModule,
    TaskModule,
    AuthModule,
    UsersModule,
    UploadModule,
    ExternalModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
  ],
  exports: [],
})
export class AppModule {}
