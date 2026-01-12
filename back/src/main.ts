import { NestFactory } from '@nestjs/core';
import * as dotenv from 'dotenv';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { WrapResponseInterceptor } from './commom/interceptors/wrap-response.interceptor';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['verbose', 'error', 'warn', 'fatal', 'log'],
    bufferLogs: true,
    bodyParser: true,
    cors: true,
    rawBody: true,
  });

  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('IT Lindos 5ª Edição - API')
    .setDescription('Documentação da API')
    .setVersion('1.0')
    .addBearerAuth() // API com login
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  app.useGlobalInterceptors(new WrapResponseInterceptor())

  app.enableCors({
    origin: `http://localhost:4200`, //Autoriza o angular
    credentials: true,
  })

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
