import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // MySQL Connection (Case-Insensitive)
    TypeOrmModule.forRoot({
      name: 'mysql', // Give the connection a name
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'rootpassword',
      database: 'collation_test',
      entities: [User],
      synchronize: true, // Auto-creates schema. Good for dev, not for prod.
    }),

    // PostgreSQL Connection (Case-Sensitive)
    TypeOrmModule.forRoot({
      name: 'postgres', // Give the connection a name
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'password',
      database: 'collation_test',
      entities: [User],
      synchronize: true,
    }),

    UsersModule, // Our feature module
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}