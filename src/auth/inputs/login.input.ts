import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

@InputType()
export class LoginInput {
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
