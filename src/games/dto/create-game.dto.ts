import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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
}
