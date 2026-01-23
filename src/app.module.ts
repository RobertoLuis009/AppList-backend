import { Module } from '@nestjs/common';
import { PrismaService } from '@/common/prisma';
import { GamesModule } from '@/games';

@Module({
  imports: [GamesModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
