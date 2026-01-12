import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service'; // Ajuste o caminho se necessário (deve apontar para o seu serviço)
import { ConfigModule } from 'src/config/config.module';


@Module({
  imports: [ConfigModule],
  // 2. Declara o serviço como um provedor
  providers: [PrismaService], 
  // 3. Exporta o serviço
  exports: [PrismaService], 
})
export class PrismaServiceModule {} // Dê um nome claro, como PrismaServiceModule