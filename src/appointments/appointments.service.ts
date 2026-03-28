import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { CreateAppointmentDTO } from 'src/dto/appointment.dto';

@Injectable()
export class AppointmentsService {
  private supabase;

  constructor() {
    this.supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_KEY!,
    );
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('appointments')
      .select('*')
      .order('time', { ascending: true });

    if (error) throw new Error(error.message);
    return data;
  }

  async create(appointment: CreateAppointmentDTO) {
    const { data, error } = await this.supabase
      .from('appointments')
      .insert([appointment])
      .select();

    if (error) throw new Error(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await this.supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
    return { success: true };
  }

  async update(id: string, appointment: any) {
    const { data, error } = await this.supabase
      .from('appointments')
      .update(appointment)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }
}
