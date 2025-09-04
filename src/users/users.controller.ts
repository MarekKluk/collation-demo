import {
  Controller,
  Post,
  Get,
  Body,
  Query,
} from '@nestjs/common';
import { UsersService, DbType } from './users.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post()
  createUser(
    @Query('db') db: DbType,
    @Body() body: { username: string; email: string },
  ) {
    return this.usersService.createUser(
      db,
      body.username,
      body.email,
    );
  }

  @Get('find')
  findUserByUsername(
    @Query('db') db: DbType,
    @Query('username') username: string,
  ) {
    return this.usersService.findUserByUsername(
      db,
      username,
    );
  }

  @Get()
  findAll(@Query('db') db: DbType) {
    return this.usersService.findAll(db);
  }
}
