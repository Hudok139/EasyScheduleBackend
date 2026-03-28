import { IsOptional, IsString } from 'class-validator';
import { OmitType } from '@nestjs/mapped-types';

export class AppointmentDTO {
  @IsString()
  id: string;

  @IsString()
  client_id: string;

  @IsString()
  service: string;

  @IsString()
  time: string;

  @IsString()
  @IsOptional()
  appointmentNotes?: string;
}
export class CreateAppointmentDTO extends OmitType(AppointmentDTO, [
  'id',
] as const) {}
