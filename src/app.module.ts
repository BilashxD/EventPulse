
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { EventsModule } from './events/events.module';
import { SeatsModule } from './seats/seats.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [PrismaModule, EventsModule, SeatsModule,UsersModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
