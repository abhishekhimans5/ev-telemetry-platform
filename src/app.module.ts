import { AppController } from './app.controller';
import { AppService } from './app.service';


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionModule } from './modules/ingestion/ingestion.module';
import databaseConfig from './config/database.config';
import { ConfigModule,ConfigService } from '@nestjs/config';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig], // load our database config
      envFilePath: process.env.NODE_ENV === 'docker'
        ? '.env.docker'
        : '.env',
      
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig = configService.get('database'); // get namespaced config
        return {
          type: 'postgres',
          host: dbConfig.host,
          port: dbConfig.port,
          username: dbConfig.username,
          password: dbConfig.password,
          database: dbConfig.database,
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          synchronize: true, // dev only
          ssl: dbConfig.ssl,
        };
      },
    }),

    IngestionModule,

    AnalyticsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

