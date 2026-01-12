import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/_prisma-service/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TaskService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTaskDto: CreateTaskDto) {
    // ensure DTO matches Prisma's expected type shape
    const data: Prisma.TaskCreateInput = createTaskDto as unknown as Prisma.TaskCreateInput;
    return this.prisma.task.create({
      data,
    });
  }

  findAll() {
    return this.prisma.task.findMany();
  }

  async findOne(id: number) {
    // 1. Usa findUnique para buscar pelo ID
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    // 2. Verifica se a tarefa foi encontrada
    if (!task) {
      // Se não encontrou, lança uma exceção 404
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada.`);
    }

    // 3. Retorna a tarefa encontrada
    return task;
  }
  

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    try {
      // Usa o método update do Prisma:
      // where: { id } — Encontra o registro pelo ID
      // data: updateTaskDto — Aplica as mudanças contidas no DTO
      return await this.prisma.task.update({
        where: { id },
        data: updateTaskDto,
      });
    } catch (error) {
      // O Prisma lança um erro se o registro não for encontrado (P2025)
      if (error.code === 'P2025') {
        throw new NotFoundException(`Tarefa com ID ${id} não encontrada para atualização.`);
      }
      throw error;
    }
    // return `This action updates a #${id} task`;
  }

  async remove(id: number) {
    try {
      // Usa o método delete do Prisma:
      // where: { id } — Encontra e deleta o registro pelo ID
      return await this.prisma.task.delete({
        where: { id },
      });
    } catch (error) {
       // O Prisma lança um erro se o registro não for encontrado (P2025)
      if (error.code === 'P2025') {
        throw new NotFoundException(`Tarefa com ID ${id} não encontrada para exclusão.`);
      }
      throw error;
    }
  }
    // return `This action removes a #${id} task`;
}
