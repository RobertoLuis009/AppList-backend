import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { GamesService } from './games.service';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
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
  @ApiParam({ name: 'page', type: Number, required: false })
  @ApiParam({ name: 'limit', type: Number, required: false })
  async findAllGames(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ): Promise<any> {
    try {
      const pageNum = page ? parseInt(page, 10) : 1;
      const limitNum = limit ? parseInt(limit, 10) : 10;
      const allGames = await this.gamesService.findAllGames(pageNum, limitNum);
      return allGames;
    } catch (error) {
      throw new Error('Erro ao buscar todos os jogos');
    }
  }
  @Get('count')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Contar todos os jogos' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Jogos contados com sucesso',
  })
  async CountGames(): Promise<any> {
    try {
      const countGames = await this.gamesService.CountGames();
      return countGames;
    } catch (error) {
      throw new Error('Erro ao contar todos os jogos');
    }
  }
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buscar jogo por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Jogo encontrado com sucesso',
  })
  async findGameById(@Param('id', ParseIntPipe) id: number): Promise<any> {
    return this.gamesService.findGameById(id);
  }
}
