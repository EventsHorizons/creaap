import { IsInt, IsString, Min } from 'class-validator';

export class DiscoveryImpressionDto {
  @IsString()
  profileId!: string;

  @IsInt()
  @Min(0)
  dwellMs!: number;
}
