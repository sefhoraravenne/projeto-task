import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({example: 'Sefhora Ravenne'})
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({example: 'sefhora@itlean.com'})
  @IsEmail()
  email: string;

  @ApiProperty({example: 'Senha: 1234'})
  @IsString()
  @MinLength(6)
  password: string;
}