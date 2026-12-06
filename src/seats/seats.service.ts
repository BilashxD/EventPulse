
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateSeatsDto } from './dto/create-seat.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class SeatsService {
  constructor(private readonly prisma: PrismaService) {}

  async createSeats(eventId: string, dto: CreateSeatsDto) {
    // Check whether the event exists.
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // Normalize seat numbers.
    const seatNumbers = dto.seatNumbers.map((seat) =>
      seat.trim().toUpperCase(),
    );

    // Reject empty values after trimming.
    if (seatNumbers.some((seat) => seat.length === 0)) {
      throw new ConflictException('Seat numbers cannot be empty');
    }

    // Prevent duplicates in the same request.
    if (new Set(seatNumbers).size !== seatNumbers.length) {
      throw new ConflictException(
        'Duplicate seat numbers in the request',
      );
    }

    try {
      return await this.prisma.seat.createMany({
        data: seatNumbers.map((seatNumber) => ({
          seatNumber,
          eventId,
        })),
      });
    } catch (error) {
      // Prisma error P2002 means a unique constraint was violated.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'One or more seats already exist for this event',
        );
      }

      throw error;
    }
  }

  async findSeatsByEvent(eventId: string) {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return this.prisma.seat.findMany({
      where: { eventId },
      orderBy: { seatNumber: 'asc' },
    });
  }
}


