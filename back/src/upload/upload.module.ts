import { BadRequestException, Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { UploadController } from './upload.controller';
import { diskStorage } from 'multer';
import { PrismaService } from '../_prisma-service/prisma.service';
import { UsersService } from '../users/users.service';
import { DatabaseConfig } from 'src/config/database.config';
import { ExternalService } from 'src/external/external.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule,
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = file.originalname.split('.').pop();
          cb(null, `${uniqueSuffix}.${ext}`);
        },
      }),

      limits: {
        fileSize: 2 * 1024 * 1024, // 2MB
      },

      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/^image\/(png|jpeg|jpg)$/)) {
          return cb(
            new BadRequestException(
              'Apenas arquivos PNG/JPG/JPEG são permitidos',
            ),
            false,
          );
        }
        cb(null, true);
      },
    }),
  ],
  controllers: [UploadController],
  providers: [PrismaService, UsersService, DatabaseConfig, ExternalService],
})
export class UploadModule {}