import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightAdminFormComponent } from './flight-admin-form.component';

describe('FlightAdminFormComponent', () => {
  let component: FlightAdminFormComponent;
  let fixture: ComponentFixture<FlightAdminFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightAdminFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightAdminFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
