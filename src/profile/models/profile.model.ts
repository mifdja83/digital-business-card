import { Field, ID, ObjectType } from '@nestjs/graphql';
import { ExperienceModel } from './experience.model';
import { ProjectModel } from './project.model';
import { SkillModel } from './skill.model';

@ObjectType()
export class ProfileModel {
  @Field(() => ID) id!: number;
  @Field() name!: string;
  @Field() description!: string;
  @Field({ nullable: true }) githubUrl?: string;
  @Field({ nullable: true }) linkedinUrl?: string;
  @Field(() => [SkillModel]) skills!: SkillModel[];
  @Field(() => [ExperienceModel]) experience!: ExperienceModel[];
  @Field(() => [ProjectModel]) projects!: ProjectModel[];
}
