import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({example: "kaliana@itlean.com"})
  @IsEmail()
  email: string;

  @ApiProperty({example: "1234"})
  @IsString()
  @IsNotEmpty()
  password: string;
}
