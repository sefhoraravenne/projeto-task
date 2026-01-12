import { Injectable } from '@nestjs/common';
import{ HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ExternalService {

  constructor (private readonly httpService: HttpService){}

  async getTodo(id: number) {
    const response$ = this.httpService.get(
      `${process.env.EXTERNAL_URL}/${id}`,
    );
    const { data } = await firstValueFrom(response$);
    return data;
  }
}
