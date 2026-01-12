import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/_prisma-service/prisma.service';
import { ExternalService } from 'src/external/external.service';

@Injectable()
export class UsersService {
  constructor (
    private readonly prisma: PrismaService,
    private readonly externalService: ExternalService,
  ){}
    

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        avatarUrl: true
      }, orderBy: {createdAt: 'desc'},
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: {id},
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        avatarUrl: true
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: {email},
    })
  }

  async create (createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        name: createUserDto.name,
        email: createUserDto.email,
        password: createUserDto.password,
      }
    })
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    const dataToUpdate: any = {
      name: updateUserDto.name ?? user.name,
      email: updateUserDto.email ?? user.email,
      avatarUrl: updateUserDto.avatarUrl ?? (user as any).avatarUrl,
    };

    if (updateUserDto.password) {
      dataToUpdate.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: dataToUpdate,
      select: { id: true, name: true, email: true, avatarUrl: true, createdAt: true },
    });
  }

  async remove(id: number) {
    const user = await this.findOne(id)
    if(!user) {
      throw new NotFoundException('Usuário não encontrado')
    }

    return this.prisma.user.delete({ 
      where: { id } });
  }

  async getProfile(id: number, fraseID: number) {
    const user = await this.prisma.user.findUnique({
      where: {id},
      select: {id: true, name: true, email: true, createdAt: true, avatarUrl: true},
    });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado')
    }
    const frase = await this.externalService.getTodo(fraseID);

    let fraseParaUser: string;

    if (frase && frase.title) {
        fraseParaUser = frase.title; 
    } else {
        fraseParaUser = 'Frase não encontrada!';
    }

    (user as any).frase = fraseParaUser;
    return user;
  }

  async getDashboardData(id: number, fraseID: number) {
    const user = await this.prisma.user.findUnique({
      where: {id},
      select: {
        id: true, 
        name: true, 
        email: true, 
        createdAt: true,
        avatarUrl: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const frase = await this.externalService.getTodo(fraseID); 
    let fraseParaUser: string;
    
    if (frase && typeof frase === 'object' && 'title' in frase) {
        fraseParaUser = frase.title; 
    } else {
        fraseParaUser = 'Frase externa não encontrada.';
    }
    
    return {
      ...user,
      frase: fraseParaUser,
    };
  }

}
