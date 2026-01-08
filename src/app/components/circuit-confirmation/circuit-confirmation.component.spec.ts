import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitConfirmationComponent } from './circuit-confirmation.component';

describe('CircuitConfirmationComponent', () => {
  let component: CircuitConfirmationComponent;
  let fixture: ComponentFixture<CircuitConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircuitConfirmationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CircuitConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
