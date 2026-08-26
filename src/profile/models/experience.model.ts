import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ExperienceModel {
  @Field(() => ID)
  id: string;

  @Field()
  company: string;

  @Field()
  position: string;

  @Field({ nullable: true })
  period?: string;

  @Field(() => [String])
  achievements: string[];
}
