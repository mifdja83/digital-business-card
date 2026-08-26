import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ExperienceModel {
  @Field(() => ID) id!: number;
  @Field() company!: string;
  @Field() position!: string;
  @Field() period!: string;
  @Field(() => [String]) achievements!: string[];
}
