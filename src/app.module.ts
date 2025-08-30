import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { LeadModule } from './lead/lead.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [AuthModule, LeadModule, EmailModule],
})
export class AppModule {}
