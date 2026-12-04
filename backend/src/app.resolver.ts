import { Resolver, Query } from '@nestjs/graphql';

@Resolver()
export class AppResolver {
  @Query(() => String)
  hello(): string {
    return 'Hello from School Suite!';
  }

  @Query(() => String)
  health(): string {
    return 'School Suite API is healthy!';
  }
}
