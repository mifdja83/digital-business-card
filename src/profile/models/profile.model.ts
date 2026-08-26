import { Field, ID, ObjectType } from '@nestjs/graphql';
import { SkillModel } from './skill.model';
import { ExperienceModel } from './experience.model';
import { ProjectModel } from './project.model';
import { LinkModel } from './link.model';

@ObjectType()
export class ProfileModel {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [SkillModel])
  skills: SkillModel[];

  @Field(() => [ExperienceModel])
  experience: ExperienceModel[];

  @Field(() => [ProjectModel])
  projects: ProjectModel[];

  @Field(() => [LinkModel])
  links: LinkModel[];
}
