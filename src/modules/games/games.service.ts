import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/common/prisma';
import { CreateGameDto } from './dto';

@Injectable()
export class GamesService {
  constructor(private prisma: PrismaService) {}

  async createGame(createGameDto: CreateGameDto) {
    const game = await this.prisma.games.create({
      data: {
        content: createGameDto.content,
      },
    });
    return game;
  }
}
