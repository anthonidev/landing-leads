import { Body, Controller, Get, Post, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { CreateLeadDto } from './dto/create-lead.dto';
import { QueryLeadsDto } from './dto/query-leads.dto';
import { LeadService } from './lead.service';

@Controller('lead')
export class LeadController {
  constructor(private readonly leadService: LeadService) {}

  @Post()
  create(@Body() createLeadDto: CreateLeadDto) {
    return this.leadService.create(createLeadDto);
  }

  @Get()
  findAll(@Query() query: QueryLeadsDto) {
    return this.leadService.findAll(query);
  }

  @Get('export/csv')
  async exportCsv(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Res() res: Response,
  ) {
    const leads = await this.leadService.findForCsvExport(startDate, endDate);

    const csvHeader =
      'ID,First Name,Last Name,Email,Phone,Message,Project,Created At\n';
    const csvRows = leads
      .map((lead) => {
        const safeMessage = (lead.message ?? '').replace(/"/g, '""');
        return `${lead.id},"${lead.firstName}","${lead.lastName}","${lead.email}","${lead.phone}","${safeMessage}","${lead.project}","${lead.createdAt.toISOString()}"`;
      })
      .join('\n');

    const csv = csvHeader + csvRows;

    res.header('Content-Type', 'text/csv');
    res.header(
      'Content-Disposition',
      `attachment; filename="leads-${new Date().toISOString().split('T')[0]}.csv"`,
    );
    res.send(csv);
  }
}
