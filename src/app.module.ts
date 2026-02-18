import { Module } from '@nestjs/common';
import { PrismaService } from '@/common/prisma';
import { GamesModule } from '@/games';
import { AuthModule } from '@/auth';
import { UsersModule } from '@/Users';

@Module({
  imports: [GamesModule, AuthModule, UsersModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
