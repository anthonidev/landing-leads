import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  NODE_ENV: 'development' | 'production' | 'test';
  DATABASE_URL: string;

  AWS_SES_SMTP_USERNAME: string;
  AWS_SES_SMTP_PASSWORD: string;
  EMAIL_FROM: string;

  AUTH_PASSWORD: string;
  JWT_SECRET: string;
  REFRESH_TOKEN_SECRET: string;
}

const envsSchema = joi
  .object({
    PORT: joi.number().default(3000),
    NODE_ENV: joi
      .string()
      .valid('development', 'production', 'test')
      .default('development'),
    DATABASE_URL: joi
      .string()
      .required()
      .description('PostgreSQL database connection URL'),
    AWS_SES_SMTP_USERNAME: joi
      .string()
      .required()
      .description('AWS SES SMTP username'),
    AWS_SES_SMTP_PASSWORD: joi
      .string()
      .required()
      .description('AWS SES SMTP password'),
    EMAIL_FROM: joi
      .string()
      .email()
      .required()
      .description('Email address used for sending emails'),
    AUTH_PASSWORD: joi
      .string()
      .required()
      .description('Password for authentication'),
    JWT_SECRET: joi
      .string()
      .required()
      .description('JWT secret key for token signing'),
    REFRESH_TOKEN_SECRET: joi
      .string()
      .required()
      .description('Refresh token secret key for token signing'),
  })

  .unknown(true);

const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export const envs: EnvVars = value;
