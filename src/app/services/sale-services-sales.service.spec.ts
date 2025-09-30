import { TestBed } from '@angular/core/testing';

import { SaleServicesSalesService } from './sale-services-sales.service';

describe('SaleServicesSalesService', () => {
  let service: SaleServicesSalesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaleServicesSalesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
