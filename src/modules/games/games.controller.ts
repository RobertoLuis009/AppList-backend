import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { GamesService } from './games.service';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateGameDto } from './dto';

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
}
