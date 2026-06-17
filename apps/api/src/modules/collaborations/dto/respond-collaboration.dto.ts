import { IsIn } from 'class-validator';

export class RespondCollaborationDto {
  @IsIn(['accept', 'decline', 'cancel'])
  action!: 'accept' | 'decline' | 'cancel';
}
