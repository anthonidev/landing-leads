import { Injectable, Logger } from '@nestjs/common';
import { EmailService } from 'src/email/email.service';
import { getNewLeadNotificationTemplate } from 'src/email/templates/new-lead-notification.template';
import { PrismaService } from 'src/prisma.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { QueryLeadsDto } from './dto/query-leads.dto';

@Injectable()
export class LeadService {
  private readonly logger = new Logger(LeadService.name);

  constructor(
    private prisma: PrismaService,
    private emailService: EmailService,
  ) {}

  async create(createLeadDto: CreateLeadDto) {
    const data = {
      ...createLeadDto,
      message: createLeadDto.message ?? '',
    } as any;

    const newLead = await this.prisma.lead.create({
      data,
    });

    try {
      const htmlTemplate = getNewLeadNotificationTemplate({
        firstName: newLead.firstName,
        lastName: newLead.lastName,
        email: newLead.email,
        phone: newLead.phone,
        message: newLead.message,
        project: newLead.project,
        createdAt: newLead.createdAt,
      });

      await this.emailService.sendEmail({
        to: 'desarrollohuertas@inmobiliariahuertas.com',
        subject: `🏡 Nuevo Lead Registrado - ${newLead.project}`,
        html: htmlTemplate,
      });

      this.logger.log(`Email notification sent for new lead: ${newLead.id}`);
    } catch (error) {
      this.logger.error(
        `Failed to send email notification for lead ${newLead.id}:`,
        error.message,
      );
    }

    return newLead;
  }

  async findAll(query: QueryLeadsDto) {
    const { page = 1, limit = 10, startDate, endDate } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    const [leads, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.lead.count({ where }),
    ]);

    return {
      data: leads,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findForCsvExport(startDate?: string, endDate?: string) {
    const where: any = {};

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    return this.prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }
}
