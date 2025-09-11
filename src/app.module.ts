import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { LeadModule } from './lead/lead.module';
import { EmailModule } from './email/email.module';
import { AppController } from './app.controller';

@Module({
  imports: [AuthModule, LeadModule, EmailModule],
  controllers: [AppController],
})
export class AppModule {}
