import { TestBed } from '@angular/core/testing';

import { IntencionPago } from './intencion-pago';

describe('IntencionPago', () => {
  let service: IntencionPago;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntencionPago);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
