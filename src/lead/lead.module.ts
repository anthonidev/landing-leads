import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { EmailModule } from 'src/email/email.module';
import { LeadController } from './lead.controller';
import { LeadService } from './lead.service';

@Module({
  imports: [EmailModule],
  controllers: [LeadController],
  providers: [LeadService, PrismaService],
})
export class LeadModule {}
