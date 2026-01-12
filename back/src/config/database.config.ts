import { Injectable } from '@nestjs/common';

@Injectable()
export class DatabaseConfig {
  getDatabaseUrl(): string {
    const username = this.getUsername();
    const password = this.getPassword();
    const host = this.getHost();
    const port = this.getPort();
    const database = this.getDatabase();

    if (!username || !password || !host || !port || !database) {
      return process.env.DATABASE_URL;
    }

    return `postgresql://${username}:${password}@${host}:${port}/${database}`;
  }

  private getUsername(): string {
    return process.env.DATABASE_USERNAME;
  }

  private getPassword(): string {
    return process.env.DATABASE_PASSWORD;
  }

  private getHost(): string {
    return process.env.DATABASE_HOST;
  }

  private getPort(): string {
    return process.env.DATABASE_PORT;
  }

  private getDatabase(): string {
    return process.env.DATABASE_DB;
  }
}