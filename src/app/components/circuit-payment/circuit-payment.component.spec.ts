import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitPaymentComponent } from './circuit-payment.component';

describe('CircuitPaymentComponent', () => {
  let component: CircuitPaymentComponent;
  let fixture: ComponentFixture<CircuitPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitPaymentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CircuitPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
