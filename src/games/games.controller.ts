import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GamesService } from './games.service';
import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateGameDto } from './dto';
import { Games } from '@prisma/client';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateGameDto })
  @ApiOperation({ summary: 'Criado novo jogo' })
  async createGame(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.createGame(createGameDto);
  }
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buscar todos os jogos' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Jogos encontrados com sucesso',
  })
  async findAllGames(): Promise<any> {
    try {
      const allGames = await this.gamesService.findAllGames();
      return allGames;
    } catch (error) {
      throw new Error('Erro ao buscar todos os jogos');
    }
  }
}
