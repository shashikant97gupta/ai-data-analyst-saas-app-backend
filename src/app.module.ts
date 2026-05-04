import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { OrganizationsModule } from './modules/organizations/organizations.module';
import { MembershipModule } from './modules/membership/membership.module';
import { DatasetsModule } from './modules/datasets/datasets.module';
import { FilesModule } from './modules/files/files.module';
import { WorkflowsModule } from './modules/workflows/workflows.module';
import { ExecutionModule } from './modules/execution/execution.module';
import { ReportsModule } from './modules/reports/reports.module';
import { AiModule } from './ai/ai.module';
import { QueueModule } from './queue/queue.module';
import { EventsModule } from './events/events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    OrganizationsModule,
    MembershipModule,
    DatasetsModule,
    FilesModule,
    WorkflowsModule,
    ExecutionModule,
    ReportsModule,
    AiModule,
    QueueModule,
    EventsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
