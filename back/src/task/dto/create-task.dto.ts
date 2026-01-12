import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateTaskDto {
    @ApiProperty({ example: 'Estudar NestJS' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: false })
    @IsBoolean()
    @IsOptional()
    completed?: boolean;
}
