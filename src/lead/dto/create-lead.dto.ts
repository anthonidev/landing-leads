import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export enum Project {
  APOLO = 'APOLO',
  OLIVAR = 'OLIVAR',
  BICENTENARIO = 'BICENTENARIO',
  HUERTAS = 'HUERTAS',
}

export class CreateLeadDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsOptional()
  message?: string;

  @IsEnum(Project)
  project: Project;
}
