import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { DatabaseConfig } from 'src/config/database.config';


@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  
  constructor(private readonly databaseConfig: DatabaseConfig) {

    super({
      datasources: {
        db: {
          url: databaseConfig.getDatabaseUrl(),
        },
      },
      log: [
        {
          emit: 'stdout',
          level: 'query',
        },
        {
          emit: 'stdout',
          level: 'error',
        },
        {
          emit: 'stdout',
          level: 'info',
        },
        {
          emit: 'stdout',
          level: 'warn',
        },
      ],
    });
  }
  async onModuleInit() {
    await this.$connect();
    console.log('[PrismaService] Conexão com o banco estabelecida.'); // Adicione este log!
  }

  async enableShutdownHooks(app: INestApplication) {
    process.on('beforeExit', async () => {
      await app.close();
    });
  }
}

const prismaService = new PrismaService(new DatabaseConfig());

export default prismaService;

