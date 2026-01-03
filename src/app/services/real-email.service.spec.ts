import { TestBed } from '@angular/core/testing';

import { RealEmailService } from './real-email.service';

describe('RealEmailService', () => {
  let service: RealEmailService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RealEmailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
