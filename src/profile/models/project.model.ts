import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ProjectModel {
  @Field(() => ID) id!: number;
  @Field() name!: string;
  @Field() description!: string;
  @Field({ nullable: true }) url?: string;
}
