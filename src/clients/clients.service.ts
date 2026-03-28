import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { CreateClientDTO, ClientDTO } from 'src/dto/client.dto';

@Injectable()
export class ClientsService {
  private supabase;

  constructor() {
    this.supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_KEY!,
    );
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('clients')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw new Error(error.message);
    return data;
  }

  async findOne(id: string) {
    const { data, error } = await this.supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async create(client: CreateClientDTO) {
    const { name, phone } = client;

    const { data, error } = await this.supabase
      .from('clients')
      .insert([{ name, phone }])
      .select()
      .single();

    if (error) {
      console.error('Erro no Supabase:', error.message);
      throw new Error(error.message);
    }

    return data;
  }
  async update(id: string, client: ClientDTO) {
    const { data, error } = await this.supabase
      .from('clients')
      .update(client)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await this.supabase.from('clients').delete().eq('id', id);

    if (error) throw new Error(error.message);
    return { success: true };
  }
}
