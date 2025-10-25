import {
  Controller,
  Get,
  Req,
  Param,
  UseGuards,
  Post,
  Body,
  Delete,
  Patch,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UpdateWishDto } from './dto/update-wish.dto';
import { WishesService } from './wishes.service';
import { CreateWishDto } from './dto/create-wish.dto';

@Controller('students')
@UseGuards(AuthGuard('jwt'))
export class WishesController {
  constructor(private readonly wishesService: WishesService) {}

  @Get()
  async findAll(@Req() req) {
    return this.wishesService.findAll(req.user.userId, req.user.role);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.wishesService.findOne(parseInt(id));
  }

  @Post()
  async create(@Req() req, @Body() dto: CreateWishDto) {
    return this.wishesService.create(req.user.userId, dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateWishDto) {
    return this.wishesService.update(parseInt(id), dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.wishesService.delete(parseInt(id));
  }
}
