import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { User, UserRole } from '../../generated/prisma/client';
import { BaseModel } from '../../common/models/base.model';

registerEnumType(UserRole, { name: 'UserRole' });

@ObjectType({ description: 'Model User' })
export class UserModel extends BaseModel implements User {
  @Field(() => String, {
    nullable: true,
    defaultValue: 'John',
    description: 'user name',
  })
  name: string;

  @Field(() => String, {
    nullable: true,
    description: 'user email',
  })
  email: string;

  @Field(() => String, {
    nullable: false,
    description: 'user password',
  })
  password: string;

  @Field(() => String, {
    nullable: true,
    description: 'user role',
  })
  role: UserRole;
}
