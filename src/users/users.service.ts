import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

export type DbType = 'mysql' | 'postgres';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User, 'mysql')
    private readonly mysqlUserRepository: Repository<User>,
    @InjectRepository(User, 'postgres')
    private readonly pgUserRepository: Repository<User>,
  ) {}

  private getRepository(db: DbType): Repository<User> {
    return db === 'mysql' ? this.mysqlUserRepository : this.pgUserRepository;
  }

  async createUser(db: DbType, username: string, email: string): Promise<User> {
    const userRepo = this.getRepository(db);
    try {
      const newUser = userRepo.create({ username, email });
      return await userRepo.save(newUser);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY' || error.code === '23505') {
        throw new BadRequestException(
          `Username '${username}' already exists in ${db}.`,
        );
      }
      throw error;
    }
  }

  async findUserByUsername(db: DbType, username: string): Promise<User | null> {
    const userRepo = this.getRepository(db);
    return userRepo.findOne({ where: { username } });
  }

  async findAll(db: DbType): Promise<User[]> {
    const userRepo = this.getRepository(db);
    return userRepo.find({
      order: {
        username: 'ASC',
      },
    });
  }
}