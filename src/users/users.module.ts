import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User], 'mysql'), // Register User for MySQL connection
    TypeOrmModule.forFeature([User], 'postgres'), // Register User for PostgreSQL connection
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
