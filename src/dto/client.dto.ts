import { OmitType } from '@nestjs/mapped-types';
import { IsOptional, IsString } from 'class-validator';

export class ClientDTO {
  @IsString()
  id: string;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  notes?: string; // Ex: "Gosta de café", "Corte degradê navalhado"

  @IsString()
  @IsOptional()
  reputation?: 'EXCELLENT' | 'GOOD' | 'BAD' | 'NO_SHOW';
}

export class CreateClientDTO extends OmitType(ClientDTO, ['id'] as const) {}
