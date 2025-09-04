import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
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

  private getRepository(
    db: DbType,
  ): Repository<User> {
    return db === 'mysql'
      ? this.mysqlUserRepository
      : this.pgUserRepository;
  }

  async createUser(
    db: DbType,
    username: string,
    email: string,
  ): Promise<User> {
    const userRepo = this.getRepository(db);
    try {
      const newUser = userRepo.create({
        username,
        email,
      });
      return await userRepo.save(newUser);
    } catch (error) {
      if (
        error.code === 'ER_DUP_ENTRY' ||
        error.code === '23505'
      ) {
        throw new BadRequestException(
          `Username '${username}' 
          already exists in ${db}.`,
        );
      }
      throw error;
    }
  }

  async findUserByUsername(
    db: DbType,
    username: string,
  ): Promise<User | null> {
    const userRepo = this.getRepository(db);
    return userRepo.findOne({
      where: { username },
    });
  }

  async findAll(db: DbType): Promise<User[]> {
    const userRepo = this.getRepository(db);
    return userRepo.find({
      order: {
        username: 'ASC',
      },
    });
  }

  async findUserByUsernameCaseSensitive(
    db: DbType,
    username: string,
  ): Promise<User | null> {
    const userRepo = this.getRepository(db);
    const queryBuilder =
      userRepo.createQueryBuilder('user');

    if (db === 'mysql') {
      // For MySQL, use a binary collation for case-sensitivity
      queryBuilder.where(
        'user.username = :username COLLATE utf8mb4_bin',
        {
          username,
        },
      );
    } else {
      // For PostgreSQL, the default is already
      // case-sensitive, but we can be explicit
      // 'C' collation enforces binary comparison
      queryBuilder.where(
        'user.username = :username COLLATE "C"',
        { username },
      );
    }

    return queryBuilder.getOne();
  }

  async findUserByUsernameCaseInsensitive(
    db: DbType,
    username: string,
  ): Promise<User | null> {
    const userRepo = this.getRepository(db);

    // For both databases, converting to a
    // common case is the most portable way
    // But let's show the DB-specific way first.

    if (db === 'postgres') {
      // In PostgreSQL, ILIKE is the standard
      // for case-insensitive matching
      return userRepo
        .createQueryBuilder('user')
        .where('user.username ILIKE :username', {
          username,
        })
        .getOne();
    }

    // For MySQL, the default is already case-insensitive,
    // so a simple findOne works
    return userRepo.findOne({
      where: { username },
    });
  }
}
