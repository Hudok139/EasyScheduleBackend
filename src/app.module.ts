import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppointmentsModule } from './appointments/appointments.module';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule } from './clients/clients.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AppointmentsModule, ClientsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
