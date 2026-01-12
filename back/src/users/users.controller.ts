import { Controller, Get, Post, Body, Patch, Put, Param, Delete, ParseIntPipe, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ApiBearerAuth, ApiParam } from '@nestjs/swagger';

@Controller('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

@Get('profile/summary/:userID/:fraseID')
  @ApiParam({ name: 'userID', type: Number, example: 10 })
  @ApiParam({ name: 'fraseID', type: Number, example: 5 })
  getProfile(
    @Param('userID') userID: string,
    @Param('fraseID') fraseID: string,
  ) {
    console.log('UserID:', userID);
    console.log('FraseID:', fraseID);
    return this.usersService.getProfile(parseInt(userID), parseInt(fraseID));
  }

// 1. Nova Rota de Dashboard
  @Get(':id/dashboard')
  async getDashboard(
    // Recebe o ID do usuário da URL
    @Param('id', ParseIntPipe) id: number,
    // Recebe o usuário logado (opcional, mas bom para validação)
    @Request() req, 
  ) {
    // **Atenção:** Em um cenário real, você faria uma checagem de segurança aqui:
    // Ex: if (id !== req.user.id) throw new ForbiddenException();


    // 🛑 1. Geração do ID aleatório: 
    // Gera um número inteiro entre 1 e X.
    const maxFrases = 200; 
    const randomFraseId = Math.floor(Math.random() * maxFrases) + 1;
    
    return this.usersService.getDashboardData(id, randomFraseId);
  }
}
