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

  async findAllGames(page: number, limit: number) {
    const allGames = await this.prisma.games.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });
    return {
      data: allGames,
      total: allGames.length,
      page,
      limit,
    };
  }

  async CountGames() {
    const countGames = await this.prisma.games.count();
    return countGames;
  }
}
