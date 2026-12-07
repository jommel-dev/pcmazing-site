import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  Matches,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { ProjectUserRefDto } from './create-project.dto';

export const PROJECT_BOARD_STATUSES = [
  'epics',
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'testing',
  'done',
] as const;

export const PROJECT_TASK_STATUSES = [
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'testing',
  'done',
] as const;

export const PROJECT_EPIC_BOARD_STATUSES = ['epics'] as const;

export const PROJECT_TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;

const PROJECT_TASK_STATUS_PATTERN = /^(backlog|todo|in_progress|in_review|testing|done|custom_[1-9][0-9]*)$/;

export class CreateProjectTaskDto {
  @IsString()
  @MaxLength(200)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @IsString()
  @Matches(PROJECT_TASK_STATUS_PATTERN)
  status?: string;

  @IsOptional()
  @IsIn(PROJECT_TASK_PRIORITIES)
  priority?: (typeof PROJECT_TASK_PRIORITIES)[number];

  @Type(() => Number)
  @IsInt()
  @Min(1)
  epicId!: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => ProjectUserRefDto)
  assignee?: ProjectUserRefDto | null;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}

export class UpdateProjectTaskDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @IsString()
  @Matches(PROJECT_TASK_STATUS_PATTERN)
  status?: string;

  @IsOptional()
  @IsIn(PROJECT_TASK_PRIORITIES)
  priority?: (typeof PROJECT_TASK_PRIORITIES)[number];

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  epicId?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => ProjectUserRefDto)
  assignee?: ProjectUserRefDto | null;

  @IsOptional()
  @IsDateString()
  dueDate?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class MoveProjectTaskDto {
  @IsString()
  @Matches(PROJECT_TASK_STATUS_PATTERN)
  status!: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  sortOrder!: number;
}

export class MoveProjectEpicDto {
  @IsIn(PROJECT_EPIC_BOARD_STATUSES)
  status!: (typeof PROJECT_EPIC_BOARD_STATUSES)[number];

  @Type(() => Number)
  @IsInt()
  @Min(0)
  sortOrder!: number;
}

export class SetCurrentPhaseDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  phaseId!: number;
}

export class CreateProjectTaskColumnDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;
}

export class UpdateProjectTaskColumnDto {
  @IsString()
  @MaxLength(100)
  title!: string;
}
