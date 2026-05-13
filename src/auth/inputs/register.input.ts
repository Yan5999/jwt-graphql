import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

@InputType()
export class RegisterInput {
  @Field(() => String)
  @IsString({ message: 'Name must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @MaxLength(50, { message: 'Max lenght 50' })
  name: string;

  @Field(() => String)
  @IsString({ message: 'Email must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @IsEmail({}, { message: 'Invalid email' })
  email: string;

  @Field(() => String)
  @IsString({ message: 'Password must be string' })
  @IsNotEmpty({ message: 'Must not be empty' })
  @MinLength(6, { message: 'Min lenght 6' })
  @MaxLength(128, { message: 'Max lenght 128' })
  password: string;
}
