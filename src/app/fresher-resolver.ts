import { ResolveFn } from '@angular/router';

export const fresherResolver: ResolveFn<boolean> = (route, state) => {
  return true;
};
