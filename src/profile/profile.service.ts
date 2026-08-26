import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/**
 * There is exactly one Profile (fixed slug "main"). A single query
 * with `include` fetches it together with all related collections —
 * simpler and cheaper than resolving each relation separately, which
 * would only pay off if relations needed independent authorization
 * or came from different data sources.
 */
@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  getProfile() {
    return this.prisma.profile.findUnique({
      where: { slug: 'main' },
      include: {
        skills: { orderBy: { name: 'asc' } },
        experience: { orderBy: { sortOrder: 'asc' } },
        projects: { orderBy: { sortOrder: 'asc' } },
      },
    });
  }
}
