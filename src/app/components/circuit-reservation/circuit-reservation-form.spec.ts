import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitReservationFormComponent } from './circuit-reservation-form.component';

describe('CircuitReservationComponent', () => {
  let component: CircuitReservationFormComponent;
  let fixture: ComponentFixture<CircuitReservationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitReservationFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CircuitReservationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
