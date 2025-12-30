import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { fresherResolver } from './fresher-resolver';

describe('fresherResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => fresherResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
