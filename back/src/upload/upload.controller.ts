import {
    Controller,
    Post,
    UploadedFile,
    UseGuards,
    UseInterceptors,
    Param,
    ParseIntPipe,
    BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from '../users/users.service';
import {
    ApiBearerAuth,
    ApiConsumes,
    ApiBody,
} from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('upload')
export class UploadController {
    constructor(private readonly usersService: UsersService) { }

    @Post(':id/avatar')
    @UseInterceptors(FileInterceptor('file'))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    })
    async uploadAvatar(
        @Param('id', ParseIntPipe) id: number,
        @UploadedFile() file: Express.Multer.File,
    ) {
        if (!file) {
            throw new BadRequestException('Arquivo não enviado');
        }

        const avatarUrl = `/uploads/${file.filename}`;

        const user = await this.usersService.update(id, { avatarUrl });

        return {
            message: 'Avatar enviado com sucesso!',
            avatarUrl,
            user,
        };
    }

}