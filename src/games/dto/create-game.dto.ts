import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { GamesStatus } from '@prisma/client';

export class CreateGameDto {
  @ApiProperty({
    description: 'The content of the game',
    example: 'The content of the game',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  content: string;

  @ApiProperty({
    description: 'The creator of the game',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  createBy: string;

  @ApiProperty({
    description: 'gender of the game',
    example: 'Action',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  gender: string;

  @ApiProperty({
    description: 'status of the game',
    example: 'Playing',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  statusId: number;
}
