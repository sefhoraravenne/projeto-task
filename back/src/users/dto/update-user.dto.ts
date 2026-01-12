import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {

  @ApiProperty({example: 'Sefhora Ravenne'})
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({example: 'sefhora@itlean.com'})
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({example: '/uploads/avatar.png'})
  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @ApiProperty({example: 'novaSenha123', required: false})
  @IsString()
  @MinLength(6)
  @IsOptional()
  password?: string;
}
