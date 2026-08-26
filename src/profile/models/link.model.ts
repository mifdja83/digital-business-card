import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LinkModel {
  @Field(() => ID)
  id: string;

  @Field()
  type: string;

  @Field()
  url: string;
}
