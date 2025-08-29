import { Module } from '@nestjs/common';
import { LeadModule } from './lead/lead.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [LeadModule, EmailModule],
})
export class AppModule {}
