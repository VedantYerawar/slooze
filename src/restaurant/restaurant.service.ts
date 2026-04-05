import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Country } from '@prisma/client';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async findAllByCountry(country: Country) {
    return this.prisma.restaurant.findMany({
      where: { country },
      include: { menuItems: true },
    });
  }

  async findOneById(id: string, country: Country) {
    return this.prisma.restaurant.findFirst({
      where: { id, country },
      include: { menuItems: true },
    });
  }
}
