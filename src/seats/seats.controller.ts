
import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { SeatsService } from './seats.service';
import { CreateSeatsDto } from './dto/create-seat.dto';

@Controller('events/:eventId/seats')
export class SeatsController {
  constructor(private readonly seatsService: SeatsService) {}

  @Post()
  createSeats(
    @Param('eventId', new ParseUUIDPipe()) eventId: string,
    @Body() dto: CreateSeatsDto,
  ) {
    return this.seatsService.createSeats(eventId, dto);
  }

  @Get()
  findSeats(
    @Param('eventId', new ParseUUIDPipe()) eventId: string,
  ) {
    return this.seatsService.findSeatsByEvent(eventId);
  }
}
