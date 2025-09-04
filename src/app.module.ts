import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // MySQL Connection (Case-Insensitive)
    TypeOrmModule.forRoot({
      name: 'mysql',
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'rootpassword',
      database: 'collation_test',
      entities: [User],
      synchronize: true,
    }),

    // PostgreSQL Connection (Case-Sensitive)
    TypeOrmModule.forRoot({
      name: 'postgres',
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'password',
      database: 'collation_test',
      entities: [User],
      synchronize: true,
    }),

    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
