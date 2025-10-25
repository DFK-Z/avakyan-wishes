import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateWishDto } from './dto/update-wish.dto';
import { CreateWishDto } from './dto/create-wish.dto';

@Injectable()
export class WishesService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll(userId: number, role: string) {
    if (role === 'ADMIN') return this.prismaService.wish.findMany();

    return this.prismaService.wish.findMany({
      where: { userId },
    });
  }

  async findOne(id: number) {
    const task = await this.prismaService.wish.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
    if (!task) throw new NotFoundException(`Запись с id ${id} не найдена`);
    return task;
  }

  async create(userId: number, dto: CreateWishDto) {
    return this.prismaService.wish.create({
      data: { ...dto, userId },
    });
  }

  async update(id: number, dto: UpdateWishDto) {
    const task = await this.prismaService.wish.findUnique({ where: { id } });
    if (!task) throw new NotFoundException(`Запись с id ${id} не найдена`);
    return this.prismaService.wish.update({ where: { id }, data: { ...dto } });
  }

  async delete(id: number) {
    const task = await this.prismaService.wish.findUnique({ where: { id } });
    if (!task) throw new NotFoundException(`Запись с id ${id} не найдена`);
    return this.prismaService.wish.delete({ where: { id } });
  }
}
