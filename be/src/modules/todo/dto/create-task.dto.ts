import { IsBoolean, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'minimal 6 karakter' })
  description: string;

  @IsNotEmpty()
  @MinLength(6, { message: 'minimal 6 karakter' })
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsBoolean()
  isDone: boolean;
}
